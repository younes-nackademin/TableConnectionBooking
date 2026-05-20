using System.Text.Json;
using TableConnectionBooking.Models;
using TableConnectionBooking.Services.Interfaces;

namespace TableConnectionBooking.Services.Bookings
{
    // Hanterar bokningar och sparar dem i JSON-fil
    public class BookingService : IBookingService
    {
        // Sökväg till bookings.json
        private readonly string _filePath;

        // JSON-inställningar
        private static readonly JsonSerializerOptions _jsonOptions = new()
        {
            // Gör JSON-filen lättare att läsa
            WriteIndented = true
        };

        public BookingService()
        {
            // Skapar sökväg till Data-mappen
            var dataFolder = Path.Combine(
                Directory.GetCurrentDirectory(),
                "Data"
            );

            // Skapar mappen om den inte finns
            if (!Directory.Exists(dataFolder))
            {
                Directory.CreateDirectory(dataFolder);
            }

            // Sökväg till bookings.json
            _filePath = Path.Combine(dataFolder, "bookings.json");

            // Skapar JSON-fil om den saknas
            if (!File.Exists(_filePath))
            {
                File.WriteAllText(_filePath, "[]");
            }
        }

        // Skapar ny bokning
        public bool CreateBooking(Booking booking)
        {
            var bookings = LoadBookings();

            // Kontrollerar dubbelbokning
            var alreadyBooked = bookings.Any(b =>
                b.Date.Date == booking.Date.Date
            );

            // Stoppar bokning om dagen redan är bokad
            if (alreadyBooked)
            {
                return false;
            }

            // Lägger till bokning
            bookings.Add(booking);

            // Sparar ändringar
            SaveBookings(bookings);

            return true;
        }

        // Hämtar alla bokningar
        public List<Booking> GetBookings()
        {
            return LoadBookings();
        }

        // Avbokar bokning via kod
        public bool CancelBooking(string code)
        {
            var bookings = LoadBookings();

            // Hittar bokning via bokningskod
            var booking = bookings.FirstOrDefault(b =>
                b.Code.Equals(code, StringComparison.OrdinalIgnoreCase));

            // Returnerar false om bokning saknas
            if (booking == null)
            {
                return false;
            }

            // Tar bort bokningen
            bookings.Remove(booking);

            // Sparar ändringar
            SaveBookings(bookings);

            return true;
        }

        // Ombokar bokning
        public bool RescheduleBooking(string code, DateTime newDate)
        {
            var bookings = LoadBookings();

            // Hittar bokning via bokningskod
            var booking = bookings.FirstOrDefault(b =>
                b.Code.Equals(code, StringComparison.OrdinalIgnoreCase));

            // Returnerar false om bokning saknas
            if (booking == null)
            {
                return false;
            }

            // Kontrollerar om nya datumet redan är bokat
            var dateAlreadyBooked = bookings.Any(b =>
                b.Date.Date == newDate.Date &&
                !b.Code.Equals(code, StringComparison.OrdinalIgnoreCase));

            // Stoppar ombokning vid dubbelbokning
            if (dateAlreadyBooked)
            {
                return false;
            }

            // Uppdaterar datum
            booking.Date = newDate;

            // Sparar ändringar
            SaveBookings(bookings);

            return true;
        }

        // Läser bokningar från JSON-fil
        private List<Booking> LoadBookings()
        {
            var json = File.ReadAllText(_filePath);

            var bookings =
                JsonSerializer.Deserialize<List<Booking>>(json);

            return bookings ?? [];
        }

        // Sparar bokningar till JSON-fil
        private void SaveBookings(List<Booking> bookings)
        {
            var json = JsonSerializer.Serialize(
                bookings,
                _jsonOptions
            );

            File.WriteAllText(_filePath, json);
        }
    }
}