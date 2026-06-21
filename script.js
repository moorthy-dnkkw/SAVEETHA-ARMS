document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. DATA STATE & LOCAL STORAGE PERSISTENCE
    // ==========================================
    
    // Default mock data if localStorage is empty
    const defaultStudents = [
        {
            regNo: "192421350",
            name: "Vimal R",
            program: "INFORMATION TECHNOLOGY",
            dob: "24/03/2007",
            mobile: "9840183148",
            email: "vimal.r@simats.edu",
            score: "92",
            attendance: [
                { code: "CSA0645", name: "Design and Analysis of Algorithms for Networking", attended: 30, total: 66, pct: 45 },
                { code: "MMA1360", name: "Mentor Mentee Meeting", attended: 23, total: 36, pct: 64 },
                { code: "SPIC2A10", name: "Project 2 for Industrial Applications", attended: 30, total: 38, pct: 79 }
            ],
            dues: [
                { id: "due_01", type: "TUITION FEE", amount: 150000, date: "15/07/2026", status: "Unpaid" },
                { id: "due_02", type: "HOSTEL FEE", amount: 80000, date: "30/06/2026", status: "Unpaid" },
                { id: "due_03", type: "EXAM FEES DUE", amount: 4500, date: "25/06/2026", status: "Unpaid" }
            ],
            payments: [
                { type: "AMENITY FEE", amount: 15000, mode: "Online", ref: "E2506070H9ZARM", date: "07/06/2025" },
                { type: "CULTURAL FEE", amount: 2500, mode: "Online", ref: "E2506070H9VB8Q", date: "07/06/2025" }
            ],
            feedback: [
                { course: "MMA1360", teach: "5", coverage: "5", comments: "Mentor meetings are conducted very efficiently.", date: "12/04/2026" }
            ],
            enrollments: [],
            offers: [
                { company: "Zoho Corporation", role: "Software Engineer Intern", package: "₹8.5 LPA", status: "Accepted", date: "15/06/2026" },
                { company: "Accenture", role: "Associate Software Engineer", package: "₹4.5 LPA", status: "Offered", date: "18/06/2026" }
            ],
            preferences: ["S.LOGANAYAGI", "Dr. Samson Ebenezar U", "Prof. Ramesh", "Anbalagan E"]
        },
        {
            regNo: "192421351",
            name: "Priya S",
            program: "INFORMATION TECHNOLOGY",
            dob: "12/08/2006",
            mobile: "9940123456",
            email: "priya.s@simats.edu",
            score: "85",
            attendance: [
                { code: "CSA0645", name: "Design and Analysis of Algorithms for Networking", attended: 56, total: 66, pct: 85 },
                { code: "MMA1360", name: "Mentor Mentee Meeting", attended: 32, total: 36, pct: 88 },
                { code: "SPIC2A10", name: "Project 2 for Industrial Applications", attended: 35, total: 38, pct: 92 }
            ],
            dues: [],
            payments: [],
            feedback: [],
            enrollments: [],
            offers: [
                { company: "Accenture", role: "Associate Software Engineer", package: "₹4.5 LPA", status: "Accepted", date: "18/06/2026" }
            ],
            preferences: ["Dr. Samson Ebenezar U", "S.LOGANAYAGI", "Anbalagan E", "Prof. Ramesh"]
        },
        {
            regNo: "192421352",
            name: "Rahul K",
            program: "INFORMATION TECHNOLOGY",
            dob: "05/11/2006",
            mobile: "9884567890",
            email: "rahul.k@simats.edu",
            score: "79",
            attendance: [
                { code: "CSA0645", name: "Design and Analysis of Algorithms for Networking", attended: 48, total: 66, pct: 72 },
                { code: "MMA1360", name: "Mentor Mentee Meeting", attended: 22, total: 36, pct: 61 },
                { code: "SPIC2A10", name: "Project 2 for Industrial Applications", attended: 31, total: 38, pct: 81 }
            ],
            dues: [],
            payments: [],
            feedback: [],
            enrollments: [],
            offers: [],
            preferences: ["Anbalagan E", "Prof. Ramesh", "Dr. Samson Ebenezar U", "S.LOGANAYAGI"]
        },
        {
            regNo: "192421353",
            name: "Sneha M",
            program: "INFORMATION TECHNOLOGY",
            dob: "19/02/2007",
            mobile: "9765432109",
            email: "sneha.m@simats.edu",
            score: "91",
            attendance: [
                { code: "CSA0645", name: "Design and Analysis of Algorithms for Networking", attended: 62, total: 66, pct: 94 },
                { code: "MMA1360", name: "Mentor Mentee Meeting", attended: 34, total: 36, pct: 94 },
                { code: "SPIC2A10", name: "Project 2 for Industrial Applications", attended: 36, total: 38, pct: 95 }
            ],
            dues: [],
            payments: [],
            feedback: [],
            enrollments: [],
            offers: [],
            preferences: ["Prof. Ramesh", "Anbalagan E", "S.LOGANAYAGI", "Dr. Samson Ebenezar U"]
        }
    ];

    const defaultMentors = [
        {
            id: "FAC001",
            name: "Dr. Samson Ebenezar U",
            department: "COMPUTER SCIENCE & ENGINEERING",
            dob: "15/05/1980",
            mobile: "9840234567",
            email: "samson@simats.edu",
            rating: "9.8",
            preferences: ["Vimal R", "Priya S", "Rahul K", "Sneha M"]
        },
        {
            id: "FAC002",
            name: "S.LOGANAYAGI",
            department: "INFORMATION TECHNOLOGY",
            dob: "22/10/1984",
            mobile: "9840567890",
            email: "loganayagi@simats.edu",
            rating: "9.5",
            preferences: ["Rahul K", "Vimal R", "Sneha M", "Priya S"]
        },
        {
            id: "FAC003",
            name: "Anbalagan E",
            department: "COMPUTER SCIENCE & ENGINEERING",
            dob: "10/03/1988",
            mobile: "9840901234",
            email: "anbalagan@simats.edu",
            rating: "9.2",
            preferences: ["Vimal R", "Sneha M", "Rahul K", "Priya S"]
        },
        {
            id: "FAC004",
            name: "Prof. Ramesh",
            department: "INFORMATION TECHNOLOGY",
            dob: "08/12/1975",
            mobile: "9840112233",
            email: "ramesh@simats.edu",
            rating: "9.6",
            preferences: ["Priya S", "Vimal R", "Sneha M", "Rahul K"]
        }
    ];

    const defaultInfraTickets = [
        { id: "TKT-0012", category: "Classroom AC", room: "Block A, Room 204", desc: "AC not cooling, filters need cleaning", status: "Resolved", date: "10/06/2026" },
        { id: "TKT-0015", category: "Wi-Fi / Internet", room: "Lab 3, Block B", desc: "Access point has packet loss of 40%", status: "In Progress", date: "19/06/2026" }
    ];

    // Load data from localStorage or save defaults
    if (!localStorage.getItem('students')) {
        localStorage.setItem('students', JSON.stringify(defaultStudents));
    }
    if (!localStorage.getItem('mentors')) {
        localStorage.setItem('mentors', JSON.stringify(defaultMentors));
    }
    if (!localStorage.getItem('infraTickets')) {
        localStorage.setItem('infraTickets', JSON.stringify(defaultInfraTickets));
    }
    if (!localStorage.getItem('allocations')) {
        localStorage.setItem('allocations', JSON.stringify({}));
    }

    let students = JSON.parse(localStorage.getItem('students'));
    let mentors = JSON.parse(localStorage.getItem('mentors'));
    let infraTickets = JSON.parse(localStorage.getItem('infraTickets'));
    let allocations = JSON.parse(localStorage.getItem('allocations'));

    function saveData() {
        localStorage.setItem('students', JSON.stringify(students));
        localStorage.setItem('mentors', JSON.stringify(mentors));
        localStorage.setItem('infraTickets', JSON.stringify(infraTickets));
        localStorage.setItem('allocations', JSON.stringify(allocations));
    }

    // ==========================================
    // 2. LOGIN & USER SESSION FLOW
    // ==========================================
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const loginView = document.getElementById('login-view');
    const dashboardView = document.getElementById('dashboard-view');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    const btnMenteeRole = document.getElementById('btn-mentee-role');
    const btnMentorRole = document.getElementById('btn-mentor-role');
    const btnAdminRole = document.getElementById('btn-admin-role');
    
    let currentRole = 'mentee'; // Default role
    let loggedUser = null; // Stored user profile details

    // Toggle active role class and set defaults
    btnMenteeRole.addEventListener('click', () => {
        currentRole = 'mentee';
        btnMenteeRole.classList.add('active');
        btnMentorRole.classList.remove('active');
        btnAdminRole.classList.remove('active');
        usernameInput.value = '192421350';
        usernameInput.placeholder = 'Username (Reg No)';
    });

    btnMentorRole.addEventListener('click', () => {
        currentRole = 'mentor';
        btnMentorRole.classList.add('active');
        btnMenteeRole.classList.remove('active');
        btnAdminRole.classList.remove('active');
        usernameInput.value = 'FAC001';
        usernameInput.placeholder = 'Username (Faculty ID)';
    });

    btnAdminRole.addEventListener('click', () => {
        currentRole = 'admin';
        btnAdminRole.classList.add('active');
        btnMenteeRole.classList.remove('active');
        btnMentorRole.classList.remove('active');
        usernameInput.value = 'admin';
        usernameInput.placeholder = 'Username (Admin ID)';
    });

    loginBtn.addEventListener('click', () => {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!username || !password) {
            alert('Please enter both username and password!');
            return;
        }

        // Verify Role Authentications
        if (currentRole === 'mentee') {
            const student = students.find(s => s.regNo === username);
            if (!student) {
                alert('Invalid Mentee Registration Number!');
                return;
            }
            loggedUser = student;
        } else if (currentRole === 'mentor') {
            const mentor = mentors.find(m => m.id === username);
            if (!mentor) {
                alert('Invalid Mentor Faculty ID!');
                return;
            }
            loggedUser = mentor;
        } else if (currentRole === 'admin') {
            if (username.toLowerCase() !== 'admin') {
                alert('Invalid Admin credentials!');
                return;
            }
            loggedUser = { name: 'SYSTEM ADMIN', id: 'admin', role: 'admin' };
        }

        // Transition views
        loginView.classList.remove('active');
        dashboardView.classList.add('active');

        // Apply role layouts
        initRoleDashboard();
    });

    logoutBtn.addEventListener('click', () => {
        loggedUser = null;
        dashboardView.classList.remove('active');
        loginView.classList.add('active');
    });


    // ==========================================
    // 3. DASHBOARD RENDER ENGINE
    // ==========================================
    function initRoleDashboard() {
        const roleBadge = document.getElementById('topbar-role-badge');
        const profileImg = document.getElementById('profile-img');
        const profileName = document.getElementById('profile-name');

        // Hide role-specific components
        document.querySelectorAll('.mentee-only').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.mentor-only').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.student-mentor-only').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.role-home-view').forEach(el => el.style.display = 'none');

        // Show navigation based on logged in role
        if (currentRole === 'mentee') {
            roleBadge.textContent = 'Mentee View';
            roleBadge.className = 'badge orange';
            profileImg.src = `https://i.pravatar.cc/150?u=${loggedUser.name}`;
            profileName.textContent = loggedUser.name.toUpperCase();

            document.querySelectorAll('.mentee-only').forEach(el => el.style.display = 'block');
            document.querySelectorAll('.student-mentor-only').forEach(el => el.style.display = 'block');
            document.getElementById('mentee-home-content').style.display = 'block';

            renderMenteeHome();
            renderMenteeDues();
            renderMenteeFeedback();
            renderMenteeEnrollment();
            renderMenteeOffers();
            renderAttendanceReport();
            renderInfraTickets();
            renderProfile();

        } else if (currentRole === 'mentor') {
            roleBadge.textContent = 'Mentor View';
            roleBadge.className = 'badge green';
            profileImg.src = `https://i.pravatar.cc/150?u=${loggedUser.id}`;
            profileName.textContent = loggedUser.name.split(' ')[0].toUpperCase();

            document.querySelectorAll('.mentor-only').forEach(el => el.style.display = 'block');
            document.querySelectorAll('.student-mentor-only').forEach(el => el.style.display = 'block');
            document.getElementById('mentor-home-content').style.display = 'block';

            renderMentorHome();
            renderAttendanceReport();
            renderInfraTickets();
            renderProfile();

        } else if (currentRole === 'admin') {
            roleBadge.textContent = 'Admin View';
            roleBadge.className = 'badge red';
            profileImg.src = `https://i.pravatar.cc/150?u=admin`;
            profileName.textContent = 'ADMIN';

            document.querySelectorAll('.admin-only').forEach(el => el.style.display = 'block');
            document.getElementById('admin-home-content').style.display = 'block';

            renderAdminHome();
            renderAdminStudents();
            renderAdminMentors();
            renderAdminMatchingPage();
            renderInfraTickets();
            renderProfile();
        }

        // Click first visible sidebar item to load landing view
        const visibleLinks = document.querySelectorAll('#sidebar-nav li');
        let clicked = false;
        visibleLinks.forEach(item => {
            if (!clicked && getComputedStyle(item).display !== 'none') {
                item.click();
                clicked = true;
            }
        });
    }

    // --- Sidebar Navigation Toggles ---
    const sidebarItems = document.querySelectorAll('#sidebar-nav li');
    const pages = document.querySelectorAll('.page-content');

    sidebarItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            sidebarItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            const targetId = item.getAttribute('data-target') || 'page-default';
            pages.forEach(p => p.classList.remove('active'));
            
            const targetPage = document.getElementById(targetId);
            if (targetPage) {
                targetPage.classList.add('active');
            } else {
                document.getElementById('page-default').classList.add('active');
            }
        });
    });


    // ==========================================
    // 4. MENTEE VIEW IMPLEMENTATIONS
    // ==========================================

    function renderMenteeHome() {
        // Stats calculations
        let totalDuesSum = loggedUser.dues.reduce((sum, due) => due.status === 'Unpaid' ? sum + due.amount : sum, 0);
        document.getElementById('m-home-dues').textContent = `₹${totalDuesSum.toLocaleString()}`;
        
        let avgAtt = Math.round(loggedUser.attendance.reduce((sum, c) => sum + c.pct, 0) / loggedUser.attendance.length);
        document.getElementById('m-home-att').textContent = `${avgAtt}%`;
        
        document.getElementById('m-home-gpa').textContent = `${loggedUser.score} / 100`;
        document.getElementById('m-home-offers').textContent = `${loggedUser.offers.length} Offer(s)`;

        // Allocation Card display
        const allocContainer = document.getElementById('student-alloc-card');
        const assignedMentorName = allocations[loggedUser.name] || allocations[loggedUser.regNo];

        if (assignedMentorName) {
            const mentorProfile = mentors.find(m => m.name === assignedMentorName || m.id === assignedMentorName);
            const rankIndex = loggedUser.preferences.indexOf(assignedMentorName) + 1;

            allocContainer.innerHTML = `
                <div class="alloc-detail-row"><span style="color: #666; font-weight: 500;">Assigned Mentor:</span> <strong style="font-size: 16px; color: #1abc9c;">${mentorProfile ? mentorProfile.name : assignedMentorName}</strong></div>
                <div class="alloc-detail-row"><span style="color: #666; font-weight: 500;">Department:</span> <strong>${mentorProfile ? mentorProfile.department : 'N/A'}</strong></div>
                <div class="alloc-detail-row"><span style="color: #666; font-weight: 500;">Email Contact:</span> <strong>${mentorProfile ? mentorProfile.email : 'N/A'}</strong></div>
                <div class="alloc-detail-row"><span style="color: #666; font-weight: 500;">Preference Rank Match:</span> <span class="badge green">Choice #${rankIndex}</span></div>
            `;
        } else {
            allocContainer.innerHTML = `
                <div style="text-align: center; padding: 10px 0; color: #e74c3c;">
                    <i class="fa-solid fa-circle-exclamation" style="font-size: 24px; margin-bottom: 8px;"></i>
                    <p style="font-weight: 500;">Mentor Allocation Pending</p>
                    <small style="color: #7f8c8d;">The matching algorithm has not been executed by the administrator yet.</small>
                </div>
            `;
        }
    }

    function renderMenteeDues() {
        const tableBody = document.querySelector('#financial-due-table tbody');
        if (!tableBody) return;
        tableBody.innerHTML = '';

        let totalDues = 0;
        const unpaidDues = loggedUser.dues.filter(d => d.status === 'Unpaid');

        if (unpaidDues.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#27ae60; font-weight:500;">All dues cleared!</td></tr>`;
        } else {
            unpaidDues.forEach(due => {
                totalDues += due.amount;
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${due.type}</strong></td>
                    <td>₹${due.amount.toLocaleString()}</td>
                    <td>${due.date}</td>
                    <td><span class="label label-red">Unpaid</span></td>
                    <td><button class="btn-print pay-due-btn" data-id="${due.id}">Pay Now</button></td>
                `;
                tableBody.appendChild(tr);
            });
        }
        document.getElementById('total-dues-badge').textContent = `Total Amount: ₹${totalDues.toLocaleString()}`;

        // Bind Pay buttons
        document.querySelectorAll('.pay-due-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const dueId = e.target.getAttribute('data-id');
                const dueIndex = loggedUser.dues.findIndex(d => d.id === dueId);
                if (dueIndex !== -1) {
                    const due = loggedUser.dues[dueIndex];
                    due.status = 'Paid';

                    // Add to payments history
                    const randomRef = 'E2606' + Math.floor(100000 + Math.random() * 900000) + 'QMA';
                    const now = new Date();
                    const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    
                    loggedUser.payments.unshift({
                        type: due.type,
                        amount: due.amount,
                        mode: 'Online',
                        ref: randomRef,
                        date: dateStr
                    });

                    // Save data & refresh
                    saveData();
                    renderMenteeDues();
                    renderMenteeHome();
                    alert(`Payment of ₹${due.amount.toLocaleString()} for ${due.type} successful! Reference: ${randomRef}`);
                }
            });
        });

        // Payment History Render
        const histBody = document.querySelector('#financial-payment-table tbody');
        histBody.innerHTML = '';
        if (loggedUser.payments.length === 0) {
            histBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#999;">No transaction history found</td></tr>`;
        } else {
            loggedUser.payments.forEach(pay => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${pay.type}</td>
                    <td>₹${pay.amount.toLocaleString()}</td>
                    <td>${pay.mode}</td>
                    <td><span style="font-family:monospace; font-size:12px;">${pay.ref}</span></td>
                    <td>${pay.date}</td>
                    <td><span class="btn-print" onclick="alert('Printing receipt...')">Receipt</span></td>
                `;
                histBody.appendChild(tr);
            });
        }
    }

    function renderMenteeFeedback() {
        const historyTableBody = document.querySelector('#feedback-history-table tbody');
        if (!historyTableBody) return;
        historyTableBody.innerHTML = '';

        if (loggedUser.feedback.length === 0) {
            historyTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#999;">No evaluations submitted yet.</td></tr>`;
        } else {
            loggedUser.feedback.forEach(fb => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><strong>${fb.course}</strong></td>
                    <td>${fb.teach} / 5</td>
                    <td>${fb.coverage} / 5</td>
                    <td>${fb.comments}</td>
                    <td>${fb.date}</td>
                `;
                historyTableBody.appendChild(tr);
            });
        }
    }

    // Bind feedback form submission
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.onsubmit = (e) => {
            e.preventDefault();
            const course = document.getElementById('feedback-course').value;
            const teach = document.getElementById('fb-rating-teach').value;
            const coverage = document.getElementById('fb-rating-coverage').value;
            const comments = document.getElementById('feedback-comments').value;
            
            const today = new Date().toLocaleDateString();

            loggedUser.feedback.unshift({ course, teach, coverage, comments, date: today });
            saveData();
            renderMenteeFeedback();
            feedbackForm.reset();
            alert('Thank you! Your course feedback has been submitted successfully.');
        };
    }

    function renderMenteeEnrollment() {
        const table = document.getElementById('enrollment-list-table');
        if (!table) return;

        // Render toggled buttons correctly
        const buttons = table.querySelectorAll('.enroll-toggle');
        buttons.forEach(btn => {
            const courseCode = btn.getAttribute('data-code');
            const isEnrolled = loggedUser.enrollments.includes(courseCode);

            if (isEnrolled) {
                btn.textContent = 'Registered';
                btn.className = 'btn-print red enroll-toggle';
            } else {
                btn.textContent = 'Register';
                btn.className = 'btn-print enroll-toggle';
            }
        });

        // Unbind previous & rebind clicks
        buttons.forEach(btn => {
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            
            newBtn.addEventListener('click', (e) => {
                const code = e.target.getAttribute('data-code');
                const enrollIndex = loggedUser.enrollments.indexOf(code);
                const seatSpan = document.getElementById(`seat-${code}`);

                let currentSeats = parseInt(seatSpan.textContent.split('/')[0]);
                let totalSeats = parseInt(seatSpan.textContent.split('/')[1]);

                if (enrollIndex === -1) {
                    if (currentSeats >= totalSeats) {
                        alert('Registration Full! No seats remaining.');
                        return;
                    }
                    loggedUser.enrollments.push(code);
                    currentSeats++;
                    alert(`Successfully enrolled in ${code}!`);
                } else {
                    loggedUser.enrollments.splice(enrollIndex, 1);
                    currentSeats--;
                    alert(`Successfully cancelled registration for ${code}.`);
                }

                seatSpan.textContent = `${currentSeats} / ${totalSeats}`;
                saveData();
                renderMenteeEnrollment();
            });
        });
    }

    function renderMenteeOffers() {
        const container = document.getElementById('offers-list-container');
        if (!container) return;
        container.innerHTML = '';

        if (loggedUser.offers.length === 0) {
            container.innerHTML = `<div style="text-align:center; padding: 20px; color:#999;">No placements currently registered</div>`;
        } else {
            loggedUser.offers.forEach(offer => {
                const card = document.createElement('div');
                card.className = 'offer-card';
                card.innerHTML = `
                    <h3>${offer.company}</h3>
                    <div class="offer-role">${offer.role}</div>
                    <div class="offer-pkg">${offer.package}</div>
                    <div class="offer-status" style="margin-top:auto;">
                        <span class="label ${offer.status === 'Accepted' ? 'label-green' : 'label-blue'}">${offer.status}</span>
                    </div>
                `;
                container.appendChild(card);
            });
        }
    }


    // ==========================================
    // 5. MENTOR VIEW IMPLEMENTATIONS
    // ==========================================

    function renderMentorHome() {
        const myMenteesList = [];
        
        // Find mentees assigned to logged-in mentor
        for (const [studentName, mentorName] of Object.entries(allocations)) {
            if (mentorName === loggedUser.name || mentorName === loggedUser.id) {
                const student = students.find(s => s.name === studentName || s.regNo === studentName);
                if (student) myMenteesList.push(student);
            }
        }

        document.getElementById('men-home-count').textContent = `${myMenteesList.length} Mentee(s)`;

        const tableBody = document.querySelector('#mentor-home-mentees-table tbody');
        tableBody.innerHTML = '';

        if (myMenteesList.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#999; padding: 15px;">No students allocated to you yet.</td></tr>`;
        } else {
            myMenteesList.forEach((stud, idx) => {
                let overallAttendance = Math.round(stud.attendance.reduce((sum, c) => sum + c.pct, 0) / stud.attendance.length);
                let badgeClass = overallAttendance >= 75 ? 'green' : 'orange';

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${idx + 1}</td>
                    <td>${stud.regNo}</td>
                    <td><strong>${stud.name}</strong></td>
                    <td>${stud.program}</td>
                    <td><span class="badge ${badgeClass}">${overallAttendance}%</span></td>
                    <td><span class="label label-blue">Allocated</span></td>
                `;
                tableBody.appendChild(tr);
            });
        }

        // Sync with the standalone "My Mentees" page table as well
        const menteesPageBody = document.querySelector('#mentor-mentees-table tbody');
        if (menteesPageBody) {
            menteesPageBody.innerHTML = tableBody.innerHTML;
        }
    }


    // ==========================================
    // 6. ADMIN VIEW: CRUD OPERATIONS & TABLES
    // ==========================================

    const studentModal = document.getElementById('student-overlay'); // Wait, check modal ID in html: 'student-modal'
    const studentModalEl = document.getElementById('student-modal');
    const mentorModalEl = document.getElementById('mentor-modal');
    
    // Dialog Triggers
    const addStudentBtn = document.getElementById('add-student-btn');
    const addMentorBtn = document.getElementById('add-mentor-btn');
    const closeStudentBtn = document.getElementById('close-student-modal-btn');
    const closeMentorBtn = document.getElementById('close-mentor-modal-btn');
    const cancelStudentBtn = document.getElementById('cancel-student-btn');
    const cancelMentorBtn = document.getElementById('cancel-mentor-btn');

    if (addStudentBtn) {
        addStudentBtn.addEventListener('click', () => {
            document.getElementById('student-form').reset();
            document.getElementById('student-modal-title').textContent = 'Add Student Record';
            document.getElementById('student-edit-mode').value = 'false';
            document.getElementById('student-reg').disabled = false;
            studentModalEl.classList.add('active');
        });
    }

    if (addMentorBtn) {
        addMentorBtn.addEventListener('click', () => {
            document.getElementById('mentor-form').reset();
            document.getElementById('mentor-modal-title').textContent = 'Add Staff / Mentor Record';
            document.getElementById('mentor-edit-mode').value = 'false';
            document.getElementById('mentor-id').disabled = false;
            mentorModalEl.classList.add('active');
        });
    }

    const closeModals = () => {
        studentModalEl.classList.remove('active');
        mentorModalEl.classList.remove('active');
    };

    [closeStudentBtn, closeMentorBtn, cancelStudentBtn, cancelMentorBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', closeModals);
    });

    // Student CRUD Submit Handler
    const studentForm = document.getElementById('student-form');
    if (studentForm) {
        studentForm.onsubmit = (e) => {
            e.preventDefault();

            const reg = document.getElementById('student-reg').value.trim();
            const name = document.getElementById('student-name').value.trim();
            const prog = document.getElementById('student-prog').value.trim();
            const dob = document.getElementById('student-dob').value.trim();
            const mobile = document.getElementById('student-mobile').value.trim();
            const email = document.getElementById('student-email').value.trim();
            const score = document.getElementById('student-score').value.trim();
            
            // Preferences parsed into list of strings
            const prefsStr = document.getElementById('student-prefs-input').value;
            const preferences = prefsStr.split(',').map(s => s.trim()).filter(s => s.length > 0);

            const isEdit = document.getElementById('student-edit-mode').value === 'true';

            if (isEdit) {
                const oldReg = document.getElementById('student-old-reg').value;
                const idx = students.findIndex(s => s.regNo === oldReg);
                if (idx !== -1) {
                    students[idx] = { 
                        ...students[idx], 
                        regNo: reg, name, program: prog, dob, mobile, email, score, preferences 
                    };
                }
            } else {
                // Verify duplication
                if (students.find(s => s.regNo === reg)) {
                    alert('Registration Number already exists!');
                    return;
                }

                students.push({
                    regNo: reg,
                    name,
                    program: prog,
                    dob,
                    mobile,
                    email,
                    score,
                    attendance: [
                        { code: "CSA0645", name: "Design and Analysis of Algorithms for Networking", attended: 0, total: 0, pct: 0 },
                        { code: "MMA1360", name: "Mentor Mentee Meeting", attended: 0, total: 0, pct: 0 }
                    ],
                    dues: [],
                    payments: [],
                    feedback: [],
                    enrollments: [],
                    offers: [],
                    preferences
                });
            }

            saveData();
            closeModals();
            renderAdminStudents();
            renderAdminMatchingPage();
            alert('Student saved successfully!');
        };
    }

    // Mentor CRUD Submit Handler
    const mentorForm = document.getElementById('mentor-form');
    if (mentorForm) {
        mentorForm.onsubmit = (e) => {
            e.preventDefault();

            const id = document.getElementById('mentor-id').value.trim();
            const name = document.getElementById('mentor-name').value.trim();
            const dept = document.getElementById('mentor-dept').value.trim();
            const dob = document.getElementById('mentor-dob').value.trim();
            const mobile = document.getElementById('mentor-mobile').value.trim();
            const email = document.getElementById('mentor-email').value.trim();
            const rating = document.getElementById('mentor-rating').value.trim();

            const prefsStr = document.getElementById('mentor-prefs-input').value;
            const preferences = prefsStr.split(',').map(s => s.trim()).filter(s => s.length > 0);

            const isEdit = document.getElementById('mentor-edit-mode').value === 'true';

            if (isEdit) {
                const oldId = document.getElementById('mentor-old-id').value;
                const idx = mentors.findIndex(m => m.id === oldId);
                if (idx !== -1) {
                    mentors[idx] = { 
                        ...mentors[idx], 
                        id, name, department: dept, dob, mobile, email, rating, preferences 
                    };
                }
            } else {
                if (mentors.find(m => m.id === id)) {
                    alert('Faculty ID already exists!');
                    return;
                }

                mentors.push({
                    id, name, department: dept, dob, mobile, email, rating, preferences
                });
            }

            saveData();
            closeModals();
            renderAdminMentors();
            renderAdminMatchingPage();
            alert('Staff / Mentor saved successfully!');
        };
    }

    function renderAdminHome() {
        document.getElementById('adm-home-stud').textContent = students.length;
        document.getElementById('adm-home-ment').textContent = mentors.length;
        
        let allocCount = Object.keys(allocations).length;
        document.getElementById('adm-home-alloc').textContent = allocCount;
        
        const statusEl = document.getElementById('adm-home-status');
        if (allocCount > 0) {
            statusEl.textContent = 'Completed';
            statusEl.className = 'widget-value';
        } else {
            statusEl.textContent = 'Pending';
        }

        // Global Table
        const globalTableBody = document.querySelector('#admin-home-global-table tbody');
        globalTableBody.innerHTML = '';

        if (allocCount === 0) {
            globalTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#999; padding: 15px;">Run allocation matching to display pairing results.</td></tr>`;
        } else {
            let sNo = 1;
            for (const [menteeName, mentorName] of Object.entries(allocations)) {
                const sObj = students.find(s => s.name === menteeName || s.regNo === menteeName);
                const mObj = mentors.find(m => m.name === mentorName || m.id === mentorName);
                
                let rank = "Preference rank not found";
                if (sObj) {
                    const idx = sObj.preferences.indexOf(mentorName);
                    rank = idx !== -1 ? `Choice #${idx + 1}` : 'Outside Preference';
                }

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${sNo++}</td>
                    <td><strong>${sObj ? sObj.name : menteeName}</strong></td>
                    <td>${mObj ? mObj.name : mentorName}</td>
                    <td><span class="badge orange">${rank}</span></td>
                    <td><span class="label label-green">Stable Match</span></td>
                `;
                globalTableBody.appendChild(tr);
            }
        }
    }

    function renderAdminStudents() {
        const tableBody = document.querySelector('#admin-students-table tbody');
        if (!tableBody) return;
        tableBody.innerHTML = '';

        students.forEach(stud => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${stud.regNo}</strong></td>
                <td>${stud.name}</td>
                <td>${stud.program}</td>
                <td>${stud.email}</td>
                <td><span style="font-size:12px; color:#555;">[${stud.preferences.join(', ')}]</span></td>
                <td>
                    <button class="btn-print edit-student-btn" data-reg="${stud.regNo}"><i class="fa-solid fa-edit"></i></button>
                    <button class="btn-print red delete-student-btn" data-reg="${stud.regNo}"><i class="fa-solid fa-trash"></i></button>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        // Bind clicks
        document.querySelectorAll('.edit-student-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const reg = e.target.closest('button').getAttribute('data-reg');
                const stud = students.find(s => s.regNo === reg);
                if (stud) {
                    document.getElementById('student-modal-title').textContent = 'Edit Student Record';
                    document.getElementById('student-edit-mode').value = 'true';
                    document.getElementById('student-old-reg').value = stud.regNo;
                    
                    document.getElementById('student-reg').value = stud.regNo;
                    document.getElementById('student-reg').disabled = true;
                    document.getElementById('student-name').value = stud.name;
                    document.getElementById('student-prog').value = stud.program;
                    document.getElementById('student-dob').value = stud.dob;
                    document.getElementById('student-mobile').value = stud.mobile;
                    document.getElementById('student-email').value = stud.email;
                    document.getElementById('student-score').value = stud.score || '';
                    document.getElementById('student-prefs-input').value = stud.preferences.join(', ');
                    
                    studentModalEl.classList.add('active');
                }
            });
        });

        document.querySelectorAll('.delete-student-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const reg = e.target.closest('button').getAttribute('data-reg');
                if (confirm(`Are you sure you want to delete student (Reg No: ${reg})?`)) {
                    students = students.filter(s => s.regNo !== reg);
                    saveData();
                    renderAdminStudents();
                    renderAdminMatchingPage();
                }
            });
        });
    }

    function renderAdminMentors() {
        const tableBody = document.querySelector('#admin-mentors-table tbody');
        if (!tableBody) return;
        tableBody.innerHTML = '';

        mentors.forEach(mentor => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${mentor.id}</strong></td>
                <td>${mentor.name}</td>
                <td>${mentor.department}</td>
                <td>${mentor.email}</td>
                <td><span style="font-size:12px; color:#555;">[${mentor.preferences.join(', ')}]</span></td>
                <td>
                    <button class="btn-print edit-mentor-btn" data-id="${mentor.id}"><i class="fa-solid fa-edit"></i></button>
                    <button class="btn-print red delete-mentor-btn" data-id="${mentor.id}"><i class="fa-solid fa-trash"></i></button>
                </td>
            `;
            tableBody.appendChild(tr);
        });

        // Bind clicks
        document.querySelectorAll('.edit-mentor-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.closest('button').getAttribute('data-id');
                const mentor = mentors.find(m => m.id === id);
                if (mentor) {
                    document.getElementById('mentor-modal-title').textContent = 'Edit Mentor Record';
                    document.getElementById('mentor-edit-mode').value = 'true';
                    document.getElementById('mentor-old-id').value = mentor.id;
                    
                    document.getElementById('mentor-id').value = mentor.id;
                    document.getElementById('mentor-id').disabled = true;
                    document.getElementById('mentor-name').value = mentor.name;
                    document.getElementById('mentor-dept').value = mentor.department;
                    document.getElementById('mentor-dob').value = mentor.dob;
                    document.getElementById('mentor-mobile').value = mentor.mobile;
                    document.getElementById('mentor-email').value = mentor.email;
                    document.getElementById('mentor-rating').value = mentor.rating;
                    document.getElementById('mentor-prefs-input').value = mentor.preferences.join(', ');

                    mentorModalEl.classList.add('active');
                }
            });
        });

        document.querySelectorAll('.delete-mentor-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.closest('button').getAttribute('data-id');
                if (confirm(`Are you sure you want to delete staff member (ID: ${id})?`)) {
                    mentors = mentors.filter(m => m.id !== id);
                    saveData();
                    renderAdminMentors();
                    renderAdminMatchingPage();
                }
            });
        });
    }


    // ==========================================
    // 7. GALE-SHAPLEY RUN ALGORITHM ENGINE
    // ==========================================
    
    function renderAdminMatchingPage() {
        const studentPrefsView = document.getElementById('admin-mentee-prefs-view');
        const mentorPrefsView = document.getElementById('admin-mentor-prefs-view');

        const sPrefs = {};
        students.forEach(s => sPrefs[s.name] = s.preferences);

        const mPrefs = {};
        mentors.forEach(m => mPrefs[m.name] = m.preferences);

        if (studentPrefsView) studentPrefsView.textContent = JSON.stringify(sPrefs, null, 2);
        if (mentorPrefsView) mentorPrefsView.textContent = JSON.stringify(mPrefs, null, 2);
    }

    const adminRunAlgoBtn = document.getElementById('admin-run-algo-btn');
    const adminResetAlgoBtn = document.getElementById('admin-reset-algo-btn');
    const adminResultsPanel = document.getElementById('admin-results-panel');
    const adminLogBox = document.getElementById('admin-algo-log');
    const adminResultsTableBody = document.querySelector('#admin-results-table tbody');

    // Shared run matching routine
    function executeMatching(logBoxEl, resultsTableBodyEl, completeCallback) {
        logBoxEl.innerHTML = '';
        resultsTableBodyEl.innerHTML = '';

        logBoxEl.innerHTML += `<div>> INITIALIZING MENTEE-OPTIMAL STABLE MATCHING (GALE-SHAPLEY)...</div>`;
        
        let freeMentees = students.map(s => s.name);
        let engagements = {}; // {mentorName: menteeName}
        let menteeProposals = {}; // {menteeName: next_index}
        
        students.forEach(s => {
            menteeProposals[s.name] = 0;
        });

        // Quick ranking mappings for mentors
        let mentorRankings = {};
        mentors.forEach(mentor => {
            mentorRankings[mentor.name] = {};
            mentor.preferences.forEach((menteeName, idx) => {
                mentorRankings[mentor.name][menteeName] = idx;
            });
        });

        function stepAlgorithm() {
            if (freeMentees.length === 0) {
                logBoxEl.innerHTML += `<div>> ALLOCATION COMPLETE. Stable matching generated successfully.</div>`;
                logBoxEl.scrollTop = logBoxEl.scrollHeight;

                allocations = engagements;
                saveData();

                // Render matching table
                let idx = 1;
                for (const [mentorName, menteeName] of Object.entries(engagements)) {
                    const studentObj = students.find(s => s.name === menteeName);
                    const mentorObj = mentors.find(m => m.name === mentorName);
                    
                    let rankMatch = "Outside Preferences";
                    if (studentObj) {
                        const rankVal = studentObj.preferences.indexOf(mentorName);
                        rankMatch = rankVal !== -1 ? `Choice #${rankVal + 1}` : rankMatch;
                    }

                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td>${idx++}</td>
                        <td><strong>${menteeName}</strong> (${studentObj ? studentObj.regNo : 'N/A'})</td>
                        <td>${mentorName} (${mentorObj ? mentorObj.id : 'N/A'})</td>
                        <td><span class="badge green">${rankMatch}</span></td>
                        <td><span class="label label-blue">Allocated</span></td>
                    `;
                    resultsTableBodyEl.appendChild(tr);
                }

                if (completeCallback) completeCallback(engagements);
                return;
            }

            const mentee = freeMentees[0];
            const studentObj = students.find(s => s.name === mentee);
            
            // Get preference index
            const propIndex = menteeProposals[mentee];

            if (!studentObj || propIndex >= studentObj.preferences.length) {
                // Student has proposed to all preference lists, they remain unallocated
                logBoxEl.innerHTML += `<div style="color: #e74c3c;">> [${mentee}] has exhausted all preferences. Stays unmatched.</div>`;
                freeMentees.shift();
                setTimeout(stepAlgorithm, 400);
                return;
            }

            const preferredMentor = studentObj.preferences[propIndex];
            logBoxEl.innerHTML += `<div>> [${mentee}] proposes to [${preferredMentor}].</div>`;
            menteeProposals[mentee]++;

            // Verify mentor exists in registry
            const mentorObj = mentors.find(m => m.name === preferredMentor);
            if (!mentorObj) {
                logBoxEl.innerHTML += `<div>  -> [${preferredMentor}] does not exist in registry. Proposal skipped.</div>`;
                setTimeout(stepAlgorithm, 400);
                return;
            }

            if (!engagements[preferredMentor]) {
                logBoxEl.innerHTML += `<div style="color: #2ecc71;">  -> [${preferredMentor}] is free and accepts proposal. [${mentee}] is temporarily paired.</div>`;
                engagements[preferredMentor] = mentee;
                freeMentees.shift();
            } else {
                const currentFiance = engagements[preferredMentor];
                const currentRank = mentorRankings[preferredMentor][currentFiance] !== undefined ? mentorRankings[preferredMentor][currentFiance] : 9999;
                const newRank = mentorRankings[preferredMentor][mentee] !== undefined ? mentorRankings[preferredMentor][mentee] : 9999;

                if (newRank < currentRank) {
                    logBoxEl.innerHTML += `<div style="color: #e67e22;">  -> [${preferredMentor}] prefers [${mentee}] (Rank: ${newRank}) over current fiancé [${currentFiance}] (Rank: ${currentRank}). Pairing updated.</div>`;
                    engagements[preferredMentor] = mentee;
                    freeMentees.shift(); // new is paired
                    freeMentees.push(currentFiance); // old becomes free
                } else {
                    logBoxEl.innerHTML += `<div style="color: #95a5a6;">  -> [${preferredMentor}] prefers current fiancé [${currentFiance}] (Rank: ${currentRank}) over [${mentee}] (Rank: ${newRank}). Proposal rejected.</div>`;
                }
            }

            logBoxEl.scrollTop = logBoxEl.scrollHeight;
            setTimeout(stepAlgorithm, 400);
        }

        setTimeout(stepAlgorithm, 400);
    }

    if (adminRunAlgoBtn) {
        adminRunAlgoBtn.addEventListener('click', () => {
            adminResultsPanel.style.display = 'block';
            executeMatching(adminLogBox, adminResultsTableBody, (results) => {
                renderAdminHome();
            });
        });
    }

    if (adminResetAlgoBtn) {
        adminResetAlgoBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all current stable matchings?')) {
                allocations = {};
                saveData();
                adminResultsPanel.style.display = 'none';
                renderAdminHome();
                alert('Allocation pairings cleared.');
            }
        });
    }

    // Connect matching run from the student "My Course" page as well
    const runBtn = document.getElementById('run-algo-btn');
    const resultsPanel = document.getElementById('results-panel');
    const logBox = document.getElementById('algo-log');
    const resultsTableBody = document.querySelector('#results-table tbody');

    if (runBtn) {
        runBtn.addEventListener('click', () => {
            resultsPanel.style.display = 'block';
            executeMatching(logBox, resultsTableBody, (results) => {
                // If logged in as mentee, refresh allocations status card
                if (currentRole === 'mentee') renderMenteeHome();
            });
        });
    }


    // ==========================================
    // 8. OTHER SHARED VIEWS (ATTENDANCE, INFRA, PROFILE)
    // ==========================================
    
    function renderAttendanceReport() {
        const tableBody = document.querySelector('#attendance-report-table tbody');
        if (!tableBody) return;
        tableBody.innerHTML = '';

        if (currentRole === 'mentee') {
            loggedUser.attendance.forEach((att, idx) => {
                let badgeClass = att.pct >= 75 ? 'green' : (att.pct >= 60 ? 'orange' : 'red');
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${idx + 1}</td>
                    <td>${att.code}</td>
                    <td><strong>${att.name}</strong></td>
                    <td>${att.attended}</td>
                    <td>${att.attended}</td>
                    <td>${att.total}</td>
                    <td>${att.total}</td>
                    <td><span class="badge ${badgeClass}">${att.pct}%</span></td>
                    <td><span class="btn-print" onclick="alert('Viewing detailed sessions...')">Detail</span></td>
                `;
                tableBody.appendChild(tr);
            });
        } else if (currentRole === 'mentor') {
            // Mentor sees dynamic summaries of courses they instruct
            const tr1 = document.createElement('tr');
            tr1.innerHTML = `
                <td>1</td>
                <td>MMA1360</td>
                <td><strong>Mentor Mentee Meeting</strong></td>
                <td>48</td>
                <td>48</td>
                <td>52</td>
                <td>52</td>
                <td><span class="badge green">92%</span></td>
                <td><span class="btn-print" onclick="alert('Viewing course roster...')"> Roster</span></td>
            `;
            tableBody.appendChild(tr1);
        }
    }

    function renderInfraTickets() {
        const tableBody = document.querySelector('#infra-history-table tbody');
        if (!tableBody) return;
        tableBody.innerHTML = '';

        infraTickets.forEach(tkt => {
            const tr = document.createElement('tr');
            let labelClass = tkt.status === 'Resolved' ? 'label-green' : 'label-blue';
            tr.innerHTML = `
                <td><span style="font-family:monospace; font-weight:bold;">${tkt.id}</span></td>
                <td>${tkt.category}</td>
                <td>${tkt.room}</td>
                <td>${tkt.desc}</td>
                <td><span class="label ${labelClass}">${tkt.status}</span></td>
                <td>${tkt.date}</td>
            `;
            tableBody.appendChild(tr);
        });
    }

    // Bind Infra tickets submission
    const infraForm = document.getElementById('infra-issue-form');
    if (infraForm) {
        infraForm.onsubmit = (e) => {
            e.preventDefault();
            const category = document.getElementById('infra-category').value;
            const room = document.getElementById('infra-room').value.trim();
            const desc = document.getElementById('infra-desc').value.trim();
            
            const randId = 'TKT-00' + Math.floor(18 + Math.random() * 80);
            const dateStr = new Date().toLocaleDateString();

            infraTickets.unshift({
                id: randId,
                category,
                room,
                desc,
                status: 'Open',
                date: dateStr
            });

            saveData();
            renderInfraTickets();
            infraForm.reset();
            alert(`Ticket ${randId} successfully submitted! Technical support team has been notified.`);
        };
    }

    function renderProfile() {
        const profName = document.getElementById('prof-name');
        const profDob = document.getElementById('prof-dob');
        const profEmail = document.getElementById('prof-email');
        const profIdLabel = document.getElementById('prof-id-label');
        const profIdVal = document.getElementById('prof-id-val');
        const profProgLabel = document.getElementById('prof-prog-label');
        const profProgVal = document.getElementById('prof-prog-val');
        const profMobile = document.getElementById('prof-mobile');
        const profLargeImg = document.getElementById('prof-large-img');
        const profScoreBadge = document.getElementById('prof-score-badge');
        const profOverviewTitle = document.getElementById('prof-overview-title');

        if (currentRole === 'mentee') {
            if (profName) profName.textContent = loggedUser.name;
            if (profDob) profDob.textContent = loggedUser.dob;
            if (profEmail) profEmail.textContent = loggedUser.email;
            if (profIdLabel) profIdLabel.textContent = 'Reg No.';
            if (profIdVal) profIdVal.textContent = loggedUser.regNo;
            if (profProgLabel) profProgLabel.textContent = 'Program';
            if (profProgVal) profProgVal.textContent = loggedUser.program;
            if (profMobile) profMobile.textContent = loggedUser.mobile;
            if (profLargeImg) profLargeImg.src = `https://i.pravatar.cc/150?u=${loggedUser.name}`;
            
            if (profScoreBadge) {
                profScoreBadge.querySelector('.score-value').textContent = loggedUser.score;
                profScoreBadge.querySelector('.score-label').textContent = 'RECORD SCORE';
                profScoreBadge.style.backgroundColor = '#3498db';
            }
            if (profOverviewTitle) profOverviewTitle.textContent = 'Student Record Overview';

        } else if (currentRole === 'mentor') {
            if (profName) profName.textContent = loggedUser.name;
            if (profDob) profDob.textContent = loggedUser.dob;
            if (profEmail) profEmail.textContent = loggedUser.email;
            if (profIdLabel) profIdLabel.textContent = 'Faculty ID';
            if (profIdVal) profIdVal.textContent = loggedUser.id;
            if (profProgLabel) profProgLabel.textContent = 'Department';
            if (profProgVal) profProgVal.textContent = loggedUser.department;
            if (profMobile) profMobile.textContent = loggedUser.mobile;
            if (profLargeImg) profLargeImg.src = `https://i.pravatar.cc/150?u=${loggedUser.id}`;

            if (profScoreBadge) {
                profScoreBadge.querySelector('.score-value').textContent = loggedUser.rating;
                profScoreBadge.querySelector('.score-label').textContent = 'FACULTY RATING';
                profScoreBadge.style.backgroundColor = '#2ecc71';
            }
            if (profOverviewTitle) profOverviewTitle.textContent = 'Faculty Achievements & Record';

        } else if (currentRole === 'admin') {
            if (profName) profName.textContent = 'SYSTEM ADMIN';
            if (profDob) profDob.textContent = 'N/A';
            if (profEmail) profEmail.textContent = 'admin@simats.edu';
            if (profIdLabel) profIdLabel.textContent = 'Admin ID';
            if (profIdVal) profIdVal.textContent = 'admin';
            if (profProgLabel) profProgLabel.textContent = 'Role';
            if (profProgVal) profProgVal.textContent = 'PORTAL ADMINISTRATOR';
            if (profMobile) profMobile.textContent = '9840000000';
            if (profLargeImg) profLargeImg.src = `https://i.pravatar.cc/150?u=admin`;

            if (profScoreBadge) {
                profScoreBadge.querySelector('.score-value').textContent = '100';
                profScoreBadge.querySelector('.score-label').textContent = 'SECURITY HEALTH';
                profScoreBadge.style.backgroundColor = '#e74c3c';
            }
            if (profOverviewTitle) profOverviewTitle.textContent = 'System Server Statistics';
        }
    }

});
