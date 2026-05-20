using Microsoft.AspNetCore.Mvc;
using TableConnectionBooking.Models;
using TableConnectionBooking.Services.Interfaces;

namespace TableConnectionBooking.Controllers
{
    // Gör klassen till en API-controller
    [ApiController]

    // API-route:
    // /api/booking
    [Route("api/[controller]")]
    public class BookingController(IBookingService bookingService) : ControllerBase
    {
        // Service för bokningslogik
        private readonly IBookingService _bookingService = bookingService;

        // Skapar ny bokning
        [HttpPost]
        public IActionResult CreateBooking([FromBody] Booking booking)
        {
            // Kontroll att data skickats med
            if (booking == null)
            {
                return BadRequest("Booking data is missing.");
            }

            // Skickar bokningen till service-lagret
            var success = _bookingService.CreateBooking(booking);

            // Om dagen redan är bokad
            if (!success)
            {
                return Conflict(new
                {
                    message = "Dagen är redan bokad."
                });
            }

            // Bokning lyckades
            return Ok(new
            {
                message = "Booking created successfully"
            });
        }

        // Hämtar alla bokningar
        [HttpGet]
        public IActionResult GetBookings()
        {
            var bookings = _bookingService.GetBookings();

            return Ok(bookings);
        }

        // Avbokar bokning via bokningskod
        [HttpDelete("{code}")]
        public IActionResult CancelBooking(string code)
        {
            // Gör koden till versaler
            var success =
                _bookingService.CancelBooking(code.ToUpper());

            // Om bokning inte hittas
            if (!success)
            {
                return NotFound(new
                {
                    message = "Ingen bokning hittades."
                });
            }

            // Avbokning lyckades
            return Ok(new
            {
                message = "Bokningen har avbokats."
            });
        }

        // Ombokar bokning
        [HttpPut("{code}")]
        public IActionResult RescheduleBooking(
            string code,
            [FromBody] RescheduleRequest request)
        {
            // Skickar ny dag till service-lagret
            var success =
                _bookingService.RescheduleBooking(
                    code.ToUpper(),
                    request.NewDate
                );

            // Om bokning inte hittas
            if (!success)
            {
                return NotFound(new
                {
                    message = "Ingen bokning hittades."
                });
            }

            // Ombokning lyckades
            return Ok(new
            {
                message = "Bokningen har ombokats."
            });
        }
    }

    // Modell för ombokning
    public class RescheduleRequest
    {
        public DateTime NewDate { get; set; }
    }
}