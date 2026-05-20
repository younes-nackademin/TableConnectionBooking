using TableConnectionBooking.Models;

namespace TableConnectionBooking.Services.Interfaces
{
    // Interface för bokningsservice
    public interface IBookingService
    {
        // Skapar ny bokning
        bool CreateBooking(Booking booking);

        // Hämtar alla bokningar
        List<Booking> GetBookings();

        // Avbokar bokning via kod
        bool CancelBooking(string code);

        // Ombokar till nytt datum
        bool RescheduleBooking(string code, DateTime newDate);
    }
}