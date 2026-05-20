namespace TableConnectionBooking.Models
{
    public class Booking
    {
        public string Code { get; set; } = string.Empty; 
        public string Name { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public DateTime Date { get; set; }

    }
}