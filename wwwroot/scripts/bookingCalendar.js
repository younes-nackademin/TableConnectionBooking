window.bookingCalendar = (function () {

    // Sparar bokade datum
    const bookedDays = [];

    function renderCalendar(currentDate, gridElement, monthElement, inputElement) {

        // Stoppar funktionen om element saknas
        if (!gridElement || !monthElement) {
            return;
        }

        // Tömmer kalendern innan den renderas om
        gridElement.innerHTML = "";

        // Hämtar dagens datum
        const today = new Date();

        // Tar bort tid från datumet
        today.setHours(0, 0, 0, 0);

        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        
        const monthNames = [
            "Januari",
            "Februari",
            "Mars",
            "April",
            "Maj",
            "Juni",
            "Juli",
            "Augusti",
            "September",
            "Oktober",
            "November",
            "December"
        ];

        // Visar aktuell månad och år
        monthElement.textContent = `${monthNames[month]} ${year}`;

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        // Hämtar vilken veckodag månaden börjar på
        let paddingDays = firstDay.getDay();

        // Anpassar så veckan börjar på måndag
        if (paddingDays === 0) {
            paddingDays = 7;
        }

        paddingDays = paddingDays - 1;

        const daysInMonth = lastDay.getDate();
        const totalSquares = paddingDays + daysInMonth;

        // Loopar igenom alla kalender-rutor
        for (let i = 1; i <= totalSquares; i++) {

            const daySquare = document.createElement("div");

            // Skapar tomma rutor före månadens första dag
            if (i <= paddingDays) {

                daySquare.classList.add("calendar-empty");

            } else {

                const dayNumber = i - paddingDays;

                // Skapar datumformat YYYY-MM-DD
                const fullDate =
                    `${year}-${String(month + 1).padStart(2, "0")}-${String(dayNumber).padStart(2, "0")}`;

                const dayDate = new Date(year, month, dayNumber);

                // Tar bort tid från datumet
                dayDate.setHours(0, 0, 0, 0);

                daySquare.innerText = dayNumber;
                daySquare.classList.add("calendar-day");

                // Blockerar gamla datum
                if (dayDate < today) {

                    daySquare.classList.add("calendar-day--disabled");

                    // Markerar bokade datum
                } else if (bookedDays.includes(fullDate)) {

                    daySquare.classList.add("calendar-day--booked");

                } else {

                    // Markerar lediga datum
                    daySquare.classList.add("calendar-day--available");

                    // Sparar valt datum vid klick
                    daySquare.addEventListener("click", function () {

                        if (inputElement) {
                            inputElement.value = fullDate;
                        }

                        // Tar bort tidigare vald dag
                        gridElement
                            .querySelectorAll(".calendar-day")
                            .forEach(function (day) {
                                day.classList.remove("calendar-day--selected");
                            });

                        // Markerar vald dag
                        daySquare.classList.add("calendar-day--selected");
                    });
                }
            }

            // Lägger till rutan i kalendern
            gridElement.appendChild(daySquare);
        }
    }

    // Lägger till bokat datum
    function addBookedDay(date) {

        // Förhindrar dubletter
        if (!bookedDays.includes(date)) {
            bookedDays.push(date);
        }
    }

    // Tar bort bokat datum
    function removeBookedDay(date) {

        const index = bookedDays.indexOf(date);

        if (index > -1) {
            bookedDays.splice(index, 1);
        }
    }

    // Tömmer alla bokade datum
    function clearBookedDays() {
        bookedDays.length = 0;
    }

    // Laddar flera bokade datum
    function loadBookedDays(dates) {

        clearBookedDays();

        dates.forEach(function (date) {
            addBookedDay(date);
        });
    }

    // Kontrollerar om datum redan är bokat
    function isBooked(date) {
        return bookedDays.includes(date);
    }

    // Gör funktionerna tillgängliga utanför filen
    return {
        renderCalendar: renderCalendar,
        addBookedDay: addBookedDay,
        removeBookedDay: removeBookedDay,
        clearBookedDays: clearBookedDays,
        loadBookedDays: loadBookedDays,
        isBooked: isBooked
    };

})();