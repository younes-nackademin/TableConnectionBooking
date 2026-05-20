document.addEventListener("DOMContentLoaded", function () {

    // Hämtar alla bokningsknappar
    const buttons = document.querySelectorAll(".booking-box");

    // Modal och stängningsfunktioner
    const modal = document.getElementById("bookingModal");
    const overlay = modal?.querySelector(".booking-modal__overlay");
    const closeBtn = modal?.querySelector(".booking-modal__close");

    // Formulär-sektioner
    const formBook = document.getElementById("form-book");
    const formCancel = document.getElementById("form-cancel");
    const formReschedule = document.getElementById("form-reschedule");

    // Formulär
    const bookingForm = document.getElementById("bookingForm");
    const cancelBookingForm = document.getElementById("cancelBookingForm");
    const rescheduleBookingForm = document.getElementById("rescheduleBookingForm");

    // Kalender för bokning
    const calendarGrid = document.getElementById("calendarGrid");
    const calendarMonth = document.getElementById("calendarMonth");
    const bookingDateInput = document.getElementById("bookingDate");

    // Kalender för ombokning
    const calendarGridReschedule = document.getElementById("calendarGridReschedule");
    const calendarMonthReschedule = document.getElementById("calendarMonthReschedule");
    const bookingNewDateInput = document.getElementById("bookingNewDate");

    // Mina bokningar
    const myBookingsForm = document.getElementById("myBookingsForm");
    const myBookingCode = document.getElementById("myBookingCode");
    const myBookingsResult = document.getElementById("myBookingsResult");

    // Aktuell månad
    let currentDate = new Date();
    let currentRescheduleDate = new Date();

    // Skapar unik bokningskod
    function generateBookingCode() {
        return "TC-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    }

    // Hämtar bokningar från API
    async function getBookings() {
        const response = await fetch("/api/booking");
        return await response.json();
    }

    // Laddar bokade dagar till kalendern
    async function loadBookedDays() {

        const bookings = await getBookings();

        bookingCalendar.clearBookedDays();

        bookings.forEach(function (booking) {

            const dateOnly = booking.date.split("T")[0];

            bookingCalendar.addBookedDay(dateOnly);
        });

        // Renderar kalendrarna
        bookingCalendar.renderCalendar(
            currentDate,
            calendarGrid,
            calendarMonth,
            bookingDateInput
        );

        bookingCalendar.renderCalendar(
            currentRescheduleDate,
            calendarGridReschedule,
            calendarMonthReschedule,
            bookingNewDateInput
        );
    }

    // Döljer alla formulär
    function hideAllForms() {

        if (formBook) formBook.style.display = "none";
        if (formCancel) formCancel.style.display = "none";
        if (formReschedule) formReschedule.style.display = "none";
    }

    // Öppnar rätt modal beroende på knapp
    function openModal(type) {

        if (!modal) return;

        modal.classList.add("booking-modal--active");

        hideAllForms();

        // Visa boka-formulär
        if (type === "boka" && formBook) {

            formBook.style.display = "block";

            bookingCalendar.renderCalendar(
                currentDate,
                calendarGrid,
                calendarMonth,
                bookingDateInput
            );
        }

        // Visa avboka-formulär
        if (type === "avboka" && formCancel) {

            formCancel.style.display = "block";
        }

        // Visa omboka-formulär
        if (type === "omboka" && formReschedule) {

            formReschedule.style.display = "block";

            bookingCalendar.renderCalendar(
                currentRescheduleDate,
                calendarGridReschedule,
                calendarMonthReschedule,
                bookingNewDateInput
            );
        }
    }

    // Stänger modal och återställer formulär
    function closeModal() {

        if (modal) {
            modal.classList.remove("booking-modal--active");
        }

        // Reset boka
        if (bookingForm) {
            bookingForm.reset();
        }

        if (bookingDateInput) {
            bookingDateInput.value = "";
        }

        const bookingResult = document.getElementById("bookingResult");

        if (bookingResult) {

            bookingResult.innerHTML = "";
            bookingResult.style.display = "none";
        }

        // Reset avboka
        if (cancelBookingForm) {
            cancelBookingForm.reset();
        }

        const cancelResult = document.getElementById("cancelResult");

        if (cancelResult) {

            cancelResult.innerHTML = "";
            cancelResult.style.display = "none";
        }

        // Reset omboka
        if (rescheduleBookingForm) {
            rescheduleBookingForm.reset();
        }

        if (bookingNewDateInput) {
            bookingNewDateInput.value = "";
        }

        const rescheduleResult = document.getElementById("rescheduleResult");

        if (rescheduleResult) {

            rescheduleResult.innerHTML = "";
            rescheduleResult.style.display = "none";
        }

        // Visar boka-knappen igen
        const confirmBtn = document.getElementById("confirmBookingBtn");

        if (confirmBtn) {
            confirmBtn.style.display = "block";
        }
    }

    // Navigering mellan månader
    const prevMonth = document.getElementById("prevMonth");
    const nextMonth = document.getElementById("nextMonth");

    // Föregående månad
    if (prevMonth) {

        prevMonth.addEventListener("click", function () {

            const today = new Date();

            // Förhindrar tidigare månader än nuvarande
            if (
                currentDate.getMonth() <= today.getMonth() &&
                currentDate.getFullYear() <= today.getFullYear()
            ) {
                return;
            }

            currentDate.setMonth(currentDate.getMonth() - 1);

            bookingCalendar.renderCalendar(
                currentDate,
                calendarGrid,
                calendarMonth,
                bookingDateInput
            );
        });
    }

    // Nästa månad
    if (nextMonth) {

        nextMonth.addEventListener("click", function () {

            currentDate.setMonth(currentDate.getMonth() + 1);

            bookingCalendar.renderCalendar(
                currentDate,
                calendarGrid,
                calendarMonth,
                bookingDateInput
            );
        });
    }

    // Kalender för ombokning
    const prevMonthReschedule = document.getElementById("prevMonthReschedule");
    const nextMonthReschedule = document.getElementById("nextMonthReschedule");

    if (prevMonthReschedule) {

        prevMonthReschedule.addEventListener("click", function () {

            const today = new Date();

            // Förhindrar tidigare månader än nuvarande
            if (
                currentRescheduleDate.getMonth() <= today.getMonth() &&
                currentRescheduleDate.getFullYear() <= today.getFullYear()
            ) {
                return;
            }

            currentRescheduleDate.setMonth(currentRescheduleDate.getMonth() - 1);

            bookingCalendar.renderCalendar(
                currentRescheduleDate,
                calendarGridReschedule,
                calendarMonthReschedule,
                bookingNewDateInput
            );
        });
    }

    if (nextMonthReschedule) {

        nextMonthReschedule.addEventListener("click", function () {

            currentRescheduleDate.setMonth(currentRescheduleDate.getMonth() + 1);

            bookingCalendar.renderCalendar(
                currentRescheduleDate,
                calendarGridReschedule,
                calendarMonthReschedule,
                bookingNewDateInput
            );
        });
    }

    // Öppnar rätt modal beroende på knapp
    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const type = button.dataset.type;

            openModal(type);
        });
    });

    // Stänger modal
    if (overlay) overlay.addEventListener("click", closeModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    // Bokning
    if (bookingForm) {

        bookingForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const nameInput = document.getElementById("bookingName");
            const emailInput = document.getElementById("bookingEmail");

            // Kontroll att datum är valt
            if (!bookingDateInput || !bookingDateInput.value) {

                alert("Välj en ledig dag först.");
                return;
            }

            // Skapar bokningskod
            const code = generateBookingCode();

            // Ny bokning
            const newBooking = {
                code: code,
                name: nameInput?.value || "",
                email: emailInput?.value || "",
                date: bookingDateInput.value
            };

            // Skickar bokning till API
            const response = await fetch("/api/booking", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newBooking)
            });

            // Felhantering
            if (!response.ok) {

                alert("Något gick fel när bokningen skulle sparas.");
                return;
            }

            // Förhindrar dubbelbokning visuellt
            const confirmBtn = document.getElementById("confirmBookingBtn");

            if (confirmBtn) {
                confirmBtn.style.display = "none";
            }

            bookingCalendar.addBookedDay(bookingDateInput.value);

            bookingCalendar.renderCalendar(
                currentDate,
                calendarGrid,
                calendarMonth,
                bookingDateInput
            );

            // Visar resultatbox
            const resultBox = document.getElementById("bookingResult");

            if (resultBox) {

                resultBox.innerHTML = `
                    <div class="booking-result-card">
                        <p>Din bokning är sparad.</p>
                        <p>Din bokningskod är:</p>

                        <div class="booking-code-copy-box">
                            <span id="generatedBookingCode">${code}</span>

                            <button
                                id="copyBookingCodeBtn"
                                type="button"
                                class="copy-booking-code-btn">
                                Kopiera kod
                            </button>
                        </div>
                    </div>
                `;

                resultBox.style.display = "block";

                // Kopierar bokningskod
                const copyBtn = document.getElementById("copyBookingCodeBtn");

                if (copyBtn) {

                    copyBtn.addEventListener("click", function () {

                        const codeText =
                            document.getElementById("generatedBookingCode")?.textContent || "";

                        navigator.clipboard.writeText(codeText);

                        copyBtn.textContent = "Kopierad!";

                        setTimeout(function () {
                            copyBtn.textContent = "Kopiera kod";
                        }, 2000);
                    });
                }
            }
        });
    }

    // Avbokning
    if (cancelBookingForm) {

        cancelBookingForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const referenceInput = document.getElementById("bookingReference");

            const code =
                referenceInput
                    ? referenceInput.value.trim().toUpperCase()
                    : "";

            // Skickar DELETE till API
            const response = await fetch(`/api/booking/${code}`, {
                method: "DELETE"
            });

            // Felhantering
            if (!response.ok) {

                alert("Ingen bokning hittades med den koden.");
                return;
            }

            // Visar avbokningsresultat
            const cancelResult = document.getElementById("cancelResult");

            if (cancelResult) {

                cancelResult.innerHTML = `
                <div class="cancel-success">
                    <div class="success-icon">✓</div>
                    <div>
                        <h3>Tiden är avbokad</h3>
                        <p>Din bokade tid har blivit avbokad.</p>
                    </div>
                </div>
            `;

                cancelResult.style.display = "block";
            }

            // Uppdaterar kalendern
            loadBookedDays();
        });
    }

    // Ombokning
    if (rescheduleBookingForm) {

        rescheduleBookingForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const referenceInput =
                document.getElementById("bookingReferenceReschedule");

            const code =
                referenceInput
                    ? referenceInput.value.trim().toUpperCase()
                    : "";

            const newDate =
                bookingNewDateInput
                    ? bookingNewDateInput.value
                    : "";

            const bookings = await getBookings();

            // Hittar gammal bokning
            const oldBooking = bookings.find(function (b) {
                return b.code === code;
            });

            // Fel om bokning inte finns
            if (!oldBooking) {

                alert("Ingen bokning hittades med den koden.");
                return;
            }

            // Kontroll att nytt datum valts
            if (!newDate) {

                alert("Välj en ny ledig dag först.");
                return;
            }

            // Skickar PUT till API
            const response = await fetch(`/api/booking/${code}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    newDate: newDate
                })
            });

            // Felhantering
            if (!response.ok) {

                alert("Ingen bokning hittades med den koden.");
                return;
            }

            // Visar ombokningsresultat
            const rescheduleResult =
                document.getElementById("rescheduleResult");

            if (rescheduleResult) {

                rescheduleResult.innerHTML = `
        <div class="cancel-success">
            <div class="success-icon">✓</div>

            <div>
                <h3>Tiden är ombokad</h3>
                <p>Din bokning har ändrats till ${newDate}.</p>
            </div>
        </div>
    `;

                rescheduleResult.style.display = "block";
            }

            // Uppdaterar kalendern
            loadBookedDays();
        });
    }

    // Scrollar till bokningssektion
    const scrollToBooking = document.getElementById("scrollToBooking");

    if (scrollToBooking) {

        scrollToBooking.addEventListener("click", function (e) {

            e.preventDefault();

            const section = document.getElementById("booking-section");

            if (section) {

                section.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    }

    // Mina bokningar modal
    const openMyBookings = document.getElementById("openMyBookings");
    const myBookingsModal = document.getElementById("myBookingsModal");
    const closeMyBookingsModal = document.getElementById("closeMyBookingsModal");

    // Stänger mina bokningar
    function closeMyBookings() {

        myBookingsModal.classList.remove("booking-modal--active");

        if (myBookingsForm) {
            myBookingsForm.reset();
        }

        if (myBookingsResult) {
            myBookingsResult.innerHTML = "";
        }
    }

    // Öppnar mina bokningar
    if (openMyBookings && myBookingsModal) {

        openMyBookings.addEventListener("click", function (e) {

            e.preventDefault();

            myBookingsModal.classList.add("booking-modal--active");
        });
    }

    // Stänger mina bokningar
    if (closeMyBookingsModal && myBookingsModal) {

        closeMyBookingsModal.addEventListener(
            "click",
            closeMyBookings
        );
    }

    // Stänger vid klick på overlay
    if (myBookingsModal) {

        const myBookingsOverlay =
            myBookingsModal.querySelector(".booking-modal__overlay");

        if (myBookingsOverlay) {

            myBookingsOverlay.addEventListener(
                "click",
                closeMyBookings
            );
        }
    }

    // Hämtar mina bokningar
    if (myBookingsForm) {

        myBookingsForm.addEventListener("submit", async function (e) {

            e.preventDefault();

            const code =
                myBookingCode
                    ? myBookingCode.value.trim().toUpperCase()
                    : "";

            // Kontroll att kod finns
            if (!code) {

                myBookingsResult.innerHTML =
                    "<p>Skriv en bokningskod.</p>";

                return;
            }

            const bookings = await getBookings();

            // Hittar bokning
            const booking = bookings.find(function (b) {
                return b.code === code;
            });

            // Fel om bokning saknas
            if (!booking) {

                myBookingsResult.innerHTML =
                    "<p>Ingen bokning hittades.</p>";

                return;
            }

            // Visar bokningsinformation
            myBookingsResult.innerHTML = `
                <div class="booking-result-card">
                    <p><strong>Bokningskod:</strong> ${booking.code}</p>
                    <p><strong>Namn:</strong> ${booking.name}</p>
                    <p><strong>Email:</strong> ${booking.email}</p>
                    <p><strong>Datum:</strong> ${booking.date.split("T")[0]}</p>
                </div>
            `;
        });
    }

    // Stänger modal med Escape
    window.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {

            closeModal();

            if (myBookingsModal) {
                closeMyBookings();
            }
        }
    });

    // Laddar bokade dagar vid start
    loadBookedDays();
});