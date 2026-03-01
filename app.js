document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Logic
    const navItems = document.querySelectorAll('.nav-menu .nav-item');
    const modules = document.querySelectorAll('.module');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetModule = item.getAttribute('data-module');

            // Update Navigation state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update Module visibility
            modules.forEach(mod => {
                if (mod.id === `module-${targetModule}`) {
                    mod.classList.remove('hidden');
                    // Re-render map/charts to fix sizing issues in hidden divs
                    if (targetModule === 'dashboard' && dashboardMap) dashboardMap.invalidateSize();
                    if (targetModule === 'predict' && predictMap) predictMap.invalidateSize();
                    if (targetModule === 'routes' && routeMap) routeMap.invalidateSize();
                } else {
                    mod.classList.add('hidden');
                }
            });
        });
    });

    // 2. Initialize Maps (Leaflet - Dark Theme carto)
    const mapOptions = {
        center: [9.9252007, 78.1197754], // Madurai Coordinates
        zoom: 13,
        zoomControl: false
    };

    const tileLayerURL = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    const tileOptions = { attribution: '&copy; OpenStreetMap & CARTO' };

    // Dashboard Map
    const dashboardMap = L.map('main-map', mapOptions);
    L.tileLayer(tileLayerURL, tileOptions).addTo(dashboardMap);

    // Add Mock Hotspots to Dashboard Map
    L.circle([9.92, 78.12], { color: 'red', fillColor: '#f03', fillOpacity: 0.5, radius: 400 }).addTo(dashboardMap);
    L.circle([9.93, 78.15], { color: 'yellow', fillColor: '#fed049', fillOpacity: 0.5, radius: 300 }).addTo(dashboardMap);

    // Add Mock Trucks to Dashboard Map
    const truckIcon = L.divIcon({ html: '<i class="fa-solid fa-truck text-accent fa-2x"></i>', className: '', iconSize: [30, 30] });
    L.marker([9.91, 78.11], { icon: truckIcon }).addTo(dashboardMap);
    L.marker([9.94, 78.14], { icon: truckIcon }).addTo(dashboardMap);

    // Predict Map
    const predictMap = L.map('predict-map', mapOptions);
    L.tileLayer(tileLayerURL, tileOptions).addTo(predictMap);

    // Routes Map
    const routeMap = L.map('route-map', mapOptions);
    L.tileLayer(tileLayerURL, tileOptions).addTo(routeMap);
    // Draw mock multi-stop route
    const routePoints = [[9.91, 78.11], [9.92, 78.12], [9.93, 78.13], [9.94, 78.14]];
    L.polyline(routePoints, { color: '#38bdf8', weight: 4, opacity: 0.8, dashArray: '10, 10' }).addTo(routeMap);

    // 3. Initialize Charts (Chart.js)
    const ctx = document.getElementById('trendChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [
                    {
                        label: 'Complaints Logged',
                        data: [45, 52, 38, 65, 48, 70, 42],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Resolved',
                        data: [40, 48, 45, 55, 50, 60, 48],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#94a3b8' } }
                },
                scales: {
                    x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                    y: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
                }
            }
        });
    }

    // 4. Mock Data Population Functions
    function populatePredictors() {
        const list = document.getElementById('high-risk-list');
        list.innerHTML = `
            <li class="high">
                <div><h4>Ward 44 - Simmakkal</h4>
                <p class="text-secondary" style="font-size: 0.8rem">Confidence: 94% | Driver: M. Saravanan</p></div>
                <div class="tag bg-danger text-white">Critical</div>
            </li>
            <li class="high">
                <div><h4>Ward 23 - Anna Nagar</h4>
                <p class="text-secondary" style="font-size: 0.8rem">Confidence: 88% | Driver: P. Kumar</p></div>
                <div class="tag bg-danger text-white">Critical</div>
            </li>
            <li class="med">
                <div><h4>Ward 7 - KK Nagar</h4>
                <p class="text-secondary" style="font-size: 0.8rem">Confidence: 65% | Pre-emptive</p></div>
            </li>
        `;
    }

    function populateComplaints() {
        const feed = document.getElementById('complaints-feed');
        feed.innerHTML = `
            <div class="complaint-item" onclick="viewComplaint(1)">
                <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                    <span class="tag" style="color:var(--danger); border: 1px solid var(--danger);">Overflow</span>
                    <span style="color:var(--text-secondary); font-size:0.8rem;">2 mins ago</span>
                </div>
                <h4>Garbage bin overflowing near bustand</h4>
                <p style="color:var(--text-secondary); font-size:0.85rem; margin-top:4px;"><i class="fa-solid fa-location-dot"></i> Arapalayam</p>
                <div class="mt-4" style="display:flex; gap:8px;">
                    <span class="tag" style="background: rgba(56, 189, 248, 0.2); color:var(--accent-primary)">NLP: Waste Mgt</span>
                    <span class="tag" style="background: rgba(239, 68, 68, 0.2); color:var(--danger)">High Priority</span>
                </div>
            </div>
            
            <div class="complaint-item" onclick="viewComplaint(2)">
                <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                    <span class="tag" style="color:var(--warning); border: 1px solid var(--warning);">Drainage</span>
                    <span style="color:var(--text-secondary); font-size:0.8rem;">15 mins ago</span>
                </div>
                <h4>சாக்கடை அடைப்பு (Drainage Blockage)</h4>
                <p style="color:var(--text-secondary); font-size:0.85rem; margin-top:4px;"><i class="fa-solid fa-location-dot"></i> Tallakulam</p>
                <div class="mt-4" style="display:flex; gap:8px;">
                    <span class="tag" style="background: rgba(56, 189, 248, 0.2); color:var(--accent-primary)">NLP: Water Bd</span>
                </div>
            </div>
        `;
    }

    window.viewComplaint = function (id) {
        const preview = document.getElementById('complaint-preview');
        // Simple mock view update
        preview.innerHTML = `
            <div style="margin-bottom: 20px;">
                <span class="tag" style="background: rgba(56, 189, 248, 0.2); color:var(--accent-primary)">Auto-Classified: Solid Waste</span>
            </div>
            <h2>Garbage bin overflowing near bustand</h2>
            <div style="margin: 20px 0; background:rgba(0,0,0,0.3); height:200px; border-radius:12px; display:flex; align-items:center; justify-content:center; color:var(--text-secondary)">
                [Citizen Uploaded Image - NLP Image Analysis detected: 98% Garbage]
            </div>
            <p><strong>Citizen ID:</strong> CZN-88349</p>
            <p><strong>Location:</strong> 9.932, 78.111 (Arapalayam Ward 12)</p>
            <p><strong>Sentiment Analysis:</strong> highly negative <span class="tag bg-danger text-white" style="margin-left:10px">Urgent Routing Required</span></p>
            
            <div class="mt-4" style="display:flex; gap:12px;">
                <button class="btn btn-primary">Dispatch Truck TN58A4321</button>
                <button class="btn btn-outline">Reject</button>
            </div>
        `;
    }

    function populateLeaderboard() {
        const list = document.getElementById('leaderboard-list');
        list.innerHTML = `
            <div class="complaint-item" style="display:flex; align-items:center; gap:20px;">
                <h3 style="color:var(--warning)">#1</h3>
                <div class="avatar" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:rgba(0, 240, 255, 0.1);color:var(--accent-primary);border:2px solid var(--accent-primary);border-radius:50%;"><i class="fa-solid fa-user-astronaut fa-beat"></i></div>
                <div style="flex:1">
                    <h4>Anitha Ram</h4>
                    <p style="color:var(--text-secondary); font-size:0.85rem;">24 reported, 18 validated cleanups</p>
                </div>
                <div style="font-weight:700; color:var(--accent-primary)">8,450 pts</div>
            </div>
            <div class="complaint-item" style="display:flex; align-items:center; gap:20px;">
                <h3 style="color:var(--text-secondary)">#2</h3>
                <div class="avatar" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center;background:rgba(0, 240, 255, 0.1);color:var(--accent-primary);border:2px solid var(--accent-primary);border-radius:50%;"><i class="fa-solid fa-user-ninja fa-bounce"></i></div>
                <div style="flex:1">
                    <h4>Muthu K</h4>
                    <p style="color:var(--text-secondary); font-size:0.85rem;">12 reported, 8 validated cleanups</p>
                </div>
                <div style="font-weight:700; color:var(--accent-primary)">4,200 pts</div>
            </div>
        `;
    }

    function populateFleet() {
        const list = document.getElementById('fleet-list');
        list.innerHTML = `
            <li class="low">
                <div><h4>Truck TN58-AA-1234</h4>
                <p class="text-secondary" style="font-size: 0.8rem">Driver: Raja | Status: <b>On Route</b> - Zone 4</p></div>
                <div class="tag" style="border:1px solid var(--success); color:var(--success)">Efficiency: 92%</div>
            </li>
            <li class="med">
                <div><h4>Truck TN58-BB-5678</h4>
                <p class="text-secondary" style="font-size: 0.8rem">Driver: Suresh | Status: <b>Traffic Delay</b> - Zone 1</p></div>
                <div class="tag" style="border:1px solid var(--warning); color:var(--warning)">Rerouting (A*)</div>
            </li>
        `;
    }

    // Initialize initial data
    populatePredictors();
    populateComplaints();
    populateLeaderboard();
    populateFleet();

    // 5. Header Interactions
    const reportBtn = document.getElementById('report-issue-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', () => {
            // Switch to Complaints Module to simulate reporting an issue
            const complaintsNav = document.querySelector('.nav-item[data-module="complaints"]');
            if (complaintsNav) complaintsNav.click();

            // Show a simple mock alert or update the UI
            const preview = document.getElementById('complaint-preview');
            if (preview) {
                preview.innerHTML = `
                    <div class="glass-panel" style="padding: 20px; animation: slideInUp 0.3s ease-out;">
                        <h2 style="color: var(--accent-primary); margin-bottom: 20px;">Submit New Issue</h2>
                        <div style="display: flex; flex-direction: column; gap: 15px;">
                            <input type="text" placeholder="Location or Ward..." class="header-search" style="width: 100%; border-radius: 8px;">
                            <textarea placeholder="Describe the issue... (e.g. overflowing bin)" style="width: 100%; height: 100px; border-radius: 8px; background: rgba(0,0,0,0.2); border: 1px solid var(--border-light); color: var(--text-primary); padding: 10px; font-family: inherit;"></textarea>
                            <button class="btn btn-primary" onclick="alert('Mock: Issue submitted for NLP auto-classification!')" style="align-self: flex-start;">Submit to NLP Engine</button>
                        </div>
                    </div>
                `;
            }
        });
    }

    const notifBtn = document.getElementById('notification-btn');
    if (notifBtn) {
        notifBtn.addEventListener('click', () => {
            alert("No new notifications currently.");
            const badge = notifBtn.querySelector('.badge');
            if (badge) badge.style.display = 'none';
        });
    }

    const settingsBtn = document.getElementById('settings-btn');
    const settingsDropdown = document.getElementById('settings-dropdown');
    if (settingsBtn && settingsDropdown) {
        settingsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (settingsDropdown.style.display === 'flex') {
                settingsDropdown.style.display = 'none';
            } else {
                settingsDropdown.style.display = 'flex';
            }
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!settingsBtn.contains(e.target) && !settingsDropdown.contains(e.target)) {
                settingsDropdown.style.display = 'none';
            }
        });
    }

    // 6. Login Portal Logic
    const requestOtpBtn = document.getElementById('request-otp-btn');
    const verifyLoginBtn = document.getElementById('verify-login-btn');
    const backToPhoneBtn = document.getElementById('back-to-phone-btn');

    if (requestOtpBtn) {
        requestOtpBtn.addEventListener('click', () => {
            const mobileInput = document.getElementById('mobile-input').value;
            if (mobileInput.length >= 10) {
                document.getElementById('display-number').innerText = "+91 " + mobileInput;
                document.getElementById('login-step-1').classList.add('hidden');
                document.getElementById('login-step-2').classList.remove('hidden');
            } else {
                alert("Please enter a valid 10-digit mobile number.");
            }
        });
    }

    if (backToPhoneBtn) {
        backToPhoneBtn.addEventListener('click', () => {
            document.getElementById('login-step-2').classList.add('hidden');
            document.getElementById('login-step-1').classList.remove('hidden');
        });
    }

    if (verifyLoginBtn) {
        verifyLoginBtn.addEventListener('click', () => {
            // Role Selection logic
            const roleSelect = document.getElementById('login-role');
            const role = roleSelect ? roleSelect.value : 'user';

            const userNameEl = document.querySelector('.user-name');
            const userRoleEl = document.querySelector('.user-role');
            if (userNameEl && userRoleEl) {
                if (role === 'admin') {
                    userNameEl.innerText = 'Rajesh Kumar';
                    userRoleEl.innerText = 'Zone 4 Officer';
                } else {
                    userNameEl.innerText = 'Muthu K';
                    userRoleEl.innerText = 'Citizen (User)';
                }
            }

            // Mock authentication success
            document.getElementById('login-portal').style.display = 'none';
            document.getElementById('main-app').style.display = 'flex';

            // Re-invalidate map sizes now that their container acts as display: flex
            setTimeout(() => {
                if (dashboardMap) dashboardMap.invalidateSize();
                if (predictMap) predictMap.invalidateSize();
                if (routeMap) routeMap.invalidateSize();
            }, 100);
        });
    }

    // Auto-focus logic for OTP inputs
    const otpInputs = document.querySelectorAll('.otp-input');
    otpInputs.forEach((input, index) => {
        input.addEventListener('keyup', (e) => {
            if (e.key >= 0 && e.key <= 9) {
                if (index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            } else if (e.key === 'Backspace') {
                if (index > 0) {
                    otpInputs[index - 1].focus();
                }
            }
        });
    });
});
