using Microsoft.Extensions.DependencyInjection;
using TableConnectionBooking.Services.Bookings;
using TableConnectionBooking.Services.Interfaces;

namespace TableConnectionBooking.Extensions
{
    // Extension-metod för att registrera services
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddServices(
            this IServiceCollection services)
        {
            // Registrerar BookingService i dependency injection
            services.AddScoped<IBookingService, BookingService>();

            return services;
        }
    }
}