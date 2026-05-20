using TableConnectionBooking.Extensions;

// Skapar webbapplikationen
var builder = WebApplication.CreateBuilder(args);

// Registrerar controllers
builder.Services.AddControllers();

// Registrerar egna services
builder.Services.AddServices();

// Startar Umbraco
builder.CreateUmbracoBuilder()
    .AddBackOffice()
    .AddWebsite()
    .AddComposers()
    .Build();

// Bygger applikationen
var app = builder.Build();

// Startar Umbraco
await app.BootUmbracoAsync();

// Aktiverar HSTS för säkrare HTTPS
app.UseHsts();

// Säkerhetsheaders
app.Use(async (context, next) =>
{
    context.Response.Headers.Append(
        "Content-Security-Policy",
        "default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
    );

    await next();
});

// Tvingar HTTPS
app.UseHttpsRedirection();

// Startar Umbraco middleware och endpoints
app.UseUmbraco()
    .WithMiddleware(u =>
    {
        u.UseBackOffice();
        u.UseWebsite();
    })
    .WithEndpoints(u =>
    {
        u.UseBackOfficeEndpoints();
        u.UseWebsiteEndpoints();
    });

// Aktiverar API controllers
app.MapControllers();

// Startar applikationen
await app.RunAsync();