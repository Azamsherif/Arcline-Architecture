// ===========================
// Check Login Status
// ===========================
if (sessionStorage.getItem('isAdminLoggedIn') !== 'true') {
    window.location.href = 'admin-login.html';
}

// Set admin username
document.getElementById('userName').textContent = sessionStorage.getItem('adminUsername') || 'Admin';

// ===========================
// Sidebar Toggle
// ===========================
const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('toggleSidebar');

toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});

// ===========================
// Page Navigation
// ===========================
const menuItems = document.querySelectorAll('.menu-item');
const pages = document.querySelectorAll('.page-content');
const pageTitle = document.getElementById('pageTitle');

const pageTitles = {
    'dashboard': 'لوحة التحكم',
    'projects': 'إدارة المشاريع',
    'content': 'تحرير المحتوى',
    'services': 'إدارة الخدمات',
    'messages': 'رسائل العملاء'
};

menuItems.forEach(item => {
    item.addEventListener('click', () => {
        const pageName = item.getAttribute('data-page');
        
        // Remove active class from all items
        menuItems.forEach(mi => mi.classList.remove('active'));
        item.classList.add('active');
        
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show selected page
        document.getElementById(pageName + 'Page').classList.add('active');
        
        // Update page title
        pageTitle.textContent = pageTitles[pageName];
        
        // Load page data
        loadPageData(pageName);
    });
});

// ===========================
// Logout
// ===========================
document.getElementById('logoutBtn').addEventListener('click', () => {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        sessionStorage.removeItem('isAdminLoggedIn');
        sessionStorage.removeItem('adminUsername');
        window.location.href = 'admin-login.html';
    }
});

// ===========================
// Projects Management
// ===========================
let projects = JSON.parse(localStorage.getItem('projects')) || [
    {
        id: 1,
        name: 'Modern Villa',
        category: 'residential',
        location: 'Beverly Hills, California',
        year: 2024,
        area: '5,500 sq ft',
        description: 'A stunning modern villa featuring clean lines and sustainable design.',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Corporate Office',
        category: 'commercial',
        location: 'Downtown Manhattan, NY',
        year: 2023,
        area: '25,000 sq ft',
        description: 'A sophisticated corporate headquarters designed to inspire innovation.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Luxury Apartment',
        category: 'interior',
        location: 'Miami Beach, Florida',
        year: 2024,
        area: '3,200 sq ft',
        description: 'An exquisite interior design project featuring contemporary furnishings.',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Contemporary House',
        category: 'residential',
        location: 'Austin, Texas',
        year: 2023,
        area: '4,200 sq ft',
        description: 'A beautiful contemporary home with indoor-outdoor living spaces.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop'
    },
    {
        id: 5,
        name: 'Shopping Complex',
        category: 'commercial',
        location: 'Los Angeles, California',
        year: 2023,
        area: '80,000 sq ft',
        description: 'A modern retail complex with natural lighting and efficient circulation.',
        image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'Restaurant Interior',
        category: 'interior',
        location: 'Chicago, Illinois',
        year: 2024,
        area: '2,800 sq ft',
        description: 'An upscale restaurant interior with warm ambient lighting.',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop'
    }
];

function loadProjects() {
    const tbody = document.getElementById('projectsTableBody');
    tbody.innerHTML = '';
    
    projects.forEach(project => {
        const categoryNames = {
            'residential': 'سكني',
            'commercial': 'تجاري',
            'interior': 'ديكور داخلي'
        };
        
        const row = `
            <tr>
                <td><img src="${project.image}" alt="${project.name}"></td>
                <td>${project.name}</td>
                <td>${categoryNames[project.category]}</td>
                <td>${project.location}</td>
                <td>${project.year}</td>
                <td>
                    <button class="action-btn edit" onclick="editProject(${project.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteProject(${project.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    
    // Update total projects count
    document.getElementById('totalProjects').textContent = projects.length;
}

// Image Preview
document.getElementById('projectImage').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        // Check file size (max 2MB recommended for localStorage)
        const maxSize = 2 * 1024 * 1024; // 2MB
        if (file.size > maxSize) {
            alert('⚠️ تحذير: حجم الصورة كبير (' + (file.size / 1024 / 1024).toFixed(2) + ' MB)\n\nيُفضل استخدام صور أقل من 2MB للحصول على أداء أفضل.\n\nيمكنك ضغط الصورة باستخدام أدوات مثل TinyPNG أو Compressor.io');
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('imagePreview').innerHTML = 
                `<img src="${e.target.result}" alt="Preview">`;
        }
        reader.readAsDataURL(file);
    }
});

function saveProject() {
    const name = document.getElementById('projectName').value;
    const category = document.getElementById('projectCategory').value;
    const location = document.getElementById('projectLocation').value;
    const year = document.getElementById('projectYear').value;
    const area = document.getElementById('projectArea').value;
    const description = document.getElementById('projectDescription').value;
    const imageFile = document.getElementById('projectImage').files[0];
    
    if (!name || !location || !description) {
        alert('الرجاء ملء جميع الحقول المطلوبة');
        return;
    }
    
    // If image is uploaded, convert to Base64
    if (imageFile) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const newProject = {
                id: projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1,
                name,
                category,
                location,
                year: parseInt(year),
                area,
                description,
                image: e.target.result // Base64 string
            };
            
            projects.push(newProject);
            localStorage.setItem('projects', JSON.stringify(projects));
            
            loadProjects();
            updateDashboardStats();
            
            // Close modal
            bootstrap.Modal.getInstance(document.getElementById('addProjectModal')).hide();
            
            // Reset form
            document.getElementById('addProjectForm').reset();
            document.getElementById('imagePreview').innerHTML = '';
            
            alert('✅ تم إضافة المشروع بنجاح! \n\nالمشروع سيظهر الآن في الموقع الرئيسي تلقائياً في قسم ' + getCategoryNameAr(category));
        };
        reader.readAsDataURL(imageFile);
    } else {
        // No image uploaded, use default placeholder
        const newProject = {
            id: projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1,
            name,
            category,
            location,
            year: parseInt(year),
            area,
            description,
            image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop'
        };
        
        projects.push(newProject);
        localStorage.setItem('projects', JSON.stringify(projects));
        
        loadProjects();
        updateDashboardStats();
        
        // Close modal
        bootstrap.Modal.getInstance(document.getElementById('addProjectModal')).hide();
        
        // Reset form
        document.getElementById('addProjectForm').reset();
        document.getElementById('imagePreview').innerHTML = '';
        
        alert('✅ تم إضافة المشروع بنجاح! \n\nالمشروع سيظهر الآن في الموقع الرئيسي تلقائياً في قسم ' + getCategoryNameAr(category));
    }
}

function getCategoryNameAr(category) {
    const names = {
        'residential': 'Residential (السكني)',
        'commercial': 'Commercial (التجاري)',
        'interior': 'Interior (الديكور الداخلي)'
    };
    return names[category] || category;
}

function editProject(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    
    // Fill form with project data
    document.getElementById('projectName').value = project.name;
    document.getElementById('projectCategory').value = project.category;
    document.getElementById('projectLocation').value = project.location;
    document.getElementById('projectYear').value = project.year;
    document.getElementById('projectArea').value = project.area;
    document.getElementById('projectDescription').value = project.description;
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('addProjectModal'));
    modal.show();
    
    // Change save button to update
    // You can implement update functionality here
}

function deleteProject(id) {
    const project = projects.find(p => p.id === id);
    const categoryName = project ? getCategoryNameAr(project.category) : '';
    
    if (confirm('هل أنت متأكد من حذف هذا المشروع؟\n\nسيتم حذفه من الموقع الرئيسي أيضاً.')) {
        projects = projects.filter(p => p.id !== id);
        localStorage.setItem('projects', JSON.stringify(projects));
        loadProjects();
        updateDashboardStats(); // Update dashboard stats
        alert('✅ تم حذف المشروع بنجاح!\n\nتم إزالته من الموقع الرئيسي في قسم ' + categoryName);
    }
}

// ===========================
// Content Management
// ===========================
function saveHeroContent() {
    const title = document.getElementById('heroTitle').value;
    const subtitle = document.getElementById('heroSubtitle').value;
    
    if (!title || !subtitle) {
        alert('⚠️ الرجاء ملء جميع الحقول!');
        return;
    }
    
    localStorage.setItem('heroTitle', title);
    localStorage.setItem('heroSubtitle', subtitle);
    
    alert('✅ تم حفظ التغييرات بنجاح!\n\nالتحديثات ستظهر على الموقع الرئيسي فوراً.');
}

function saveAboutContent() {
    const text = document.getElementById('aboutText').value;
    
    if (!text) {
        alert('⚠️ الرجاء كتابة نص تعريفي!');
        return;
    }
    
    localStorage.setItem('aboutText', text);
    alert('✅ تم حفظ التغييرات بنجاح!\n\nالنص الجديد سيظهر في قسم "About" على الموقع فوراً.');
}

function loadContentData() {
    // Load Hero content
    const heroTitle = localStorage.getItem('heroTitle') || 'Arcline Architecture';
    const heroSubtitle = localStorage.getItem('heroSubtitle') || 'Innovative Architecture for Modern Living';
    
    document.getElementById('heroTitle').value = heroTitle;
    document.getElementById('heroSubtitle').value = heroSubtitle;
    
    // Load About content
    const aboutText = localStorage.getItem('aboutText') || 
        'Arcline is a leading architecture and interior design firm dedicated to creating innovative, sustainable, and timeless spaces.';
    document.getElementById('aboutText').value = aboutText;
    
    // Load Counters
    const yearsExp = localStorage.getItem('yearsExperience') || '15';
    const completedProjects = localStorage.getItem('completedProjects') || '250';
    const happyClients = localStorage.getItem('happyClients') || '180';
    
    document.getElementById('yearsExperience').value = yearsExp;
    document.getElementById('completedProjectsCount').value = completedProjects;
    document.getElementById('happyClientsCount').value = happyClients;
}

function saveCounters() {
    const years = document.getElementById('yearsExperience').value;
    const projects = document.getElementById('completedProjectsCount').value;
    const clients = document.getElementById('happyClientsCount').value;
    
    if (!years || !projects || !clients) {
        alert('⚠️ الرجاء ملء جميع الحقول!');
        return;
    }
    
    localStorage.setItem('yearsExperience', years);
    localStorage.setItem('completedProjects', projects);
    localStorage.setItem('happyClients', clients);
    
    alert('✅ تم حفظ الإحصائيات بنجاح!\n\nالأرقام الجديدة ستظهر في قسم "About" على الموقع فوراً.');
}

// ===========================
// Messages Management
// ===========================
let messages = JSON.parse(localStorage.getItem('messages')) || [
    {
        id: 1,
        name: 'أحمد محمد',
        email: 'ahmed@example.com',
        phone: '+1234567890',
        message: 'أريد الاستفسار عن تصميم فيلا حديثة',
        date: '2024-11-01'
    },
    {
        id: 2,
        name: 'سارة علي',
        email: 'sara@example.com',
        phone: '+1234567891',
        message: 'هل يمكنكم تصميم مكتب تجاري؟',
        date: '2024-11-02'
    },
    {
        id: 3,
        name: 'محمود حسن',
        email: 'mahmoud@example.com',
        phone: '+1234567892',
        message: 'أحتاج إلى استشارة في التصميم الداخلي',
        date: '2024-11-02'
    }
];

function loadMessages() {
    const tbody = document.getElementById('messagesTableBody');
    tbody.innerHTML = '';
    
    messages.forEach(msg => {
        const row = `
            <tr>
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td>${msg.phone}</td>
                <td>${msg.message.substring(0, 50)}...</td>
                <td>${msg.date}</td>
                <td>
                    <button class="action-btn edit" onclick="viewMessage(${msg.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteMessage(${msg.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function viewMessage(id) {
    const msg = messages.find(m => m.id === id);
    if (!msg) return;
    
    alert(`من: ${msg.name}\nالبريد: ${msg.email}\nالهاتف: ${msg.phone}\n\nالرسالة:\n${msg.message}`);
}

function deleteMessage(id) {
    if (confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
        messages = messages.filter(m => m.id !== id);
        localStorage.setItem('messages', JSON.stringify(messages));
        loadMessages();
        alert('تم حذف الرسالة بنجاح!');
    }
}

// ===========================
// Services Management
// ===========================
let services = JSON.parse(localStorage.getItem('services')) || [
    {
        id: 1,
        icon: 'fa-drafting-compass',
        title: 'Architectural Design',
        titleAr: 'التصميم المعماري',
        description: 'Creating innovative and functional architectural designs'
    },
    {
        id: 2,
        icon: 'fa-couch',
        title: 'Interior Design',
        titleAr: 'التصميم الداخلي',
        description: 'Transforming interior spaces with elegant design'
    },
    {
        id: 3,
        icon: 'fa-hard-hat',
        title: 'Supervision',
        titleAr: 'الإشراف على التنفيذ',
        description: 'Professional project supervision ensuring quality'
    },
    {
        id: 4,
        icon: 'fa-tree',
        title: 'Landscape Design',
        titleAr: 'تصميم المناظر الطبيعية',
        description: 'Creating harmonious outdoor spaces'
    }
];

// Save services to localStorage on first load
if (!localStorage.getItem('services')) {
    localStorage.setItem('services', JSON.stringify(services));
}

function loadServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = '';
    
    // Reload from localStorage to get latest data
    services = JSON.parse(localStorage.getItem('services')) || services;
    
    services.forEach(service => {
        const card = `
            <div class="col-md-6 mb-4">
                <div class="content-card">
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <i class="fas ${service.icon} fa-2x text-primary mb-3"></i>
                            <h5>${service.titleAr}</h5>
                            <p>${service.description}</p>
                        </div>
                        <div>
                            <button class="action-btn edit" onclick="editService(${service.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="action-btn delete" onclick="deleteService(${service.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

function editService(id) {
    const service = services.find(s => s.id === id);
    if (!service) return;
    
    const newTitle = prompt('أدخل العنوان الجديد:', service.titleAr);
    const newDesc = prompt('أدخل الوصف الجديد:', service.description);
    
    if (newTitle && newDesc) {
        service.titleAr = newTitle;
        service.title = newTitle;
        service.description = newDesc;
        
        // Save to localStorage
        localStorage.setItem('services', JSON.stringify(services));
        
        loadServices();
        alert('✅ تم تحديث الخدمة بنجاح!\n\nالتحديث سيظهر على الموقع الرئيسي تلقائياً.');
    }
}

function deleteService(id) {
    if (confirm('هل أنت متأكد من حذف هذه الخدمة؟\n\nسيتم حذفها من الموقع الرئيسي أيضاً.')) {
        services = services.filter(s => s.id !== id);
        
        // Save to localStorage
        localStorage.setItem('services', JSON.stringify(services));
        
        loadServices();
        updateDashboardStats(); // Update dashboard stats
        alert('✅ تم حذف الخدمة بنجاح!\n\nتم إزالتها من الموقع الرئيسي.');
    }
}

function addService() {
    const title = prompt('أدخل عنوان الخدمة:');
    const description = prompt('أدخل وصف الخدمة:');
    
    if (title && description) {
        const newService = {
            id: services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1,
            icon: 'fa-star',
            title: title,
            titleAr: title,
            description: description
        };
        
        services.push(newService);
        
        // Save to localStorage
        localStorage.setItem('services', JSON.stringify(services));
        
        loadServices();
        updateDashboardStats(); // Update dashboard stats
        alert('✅ تم إضافة الخدمة بنجاح!\n\nالخدمة الجديدة ستظهر على الموقع الرئيسي تلقائياً.');
    }
}

// ===========================
// Load Page Data
// ===========================
function loadPageData(pageName) {
    switch(pageName) {
        case 'dashboard':
            updateDashboardStats();
            break;
        case 'projects':
            loadProjects();
            break;
        case 'content':
            loadContentData();
            break;
        case 'services':
            loadServices();
            break;
        case 'messages':
            loadMessages();
            break;
    }
}

// ===========================
// Update Dashboard Statistics
// ===========================
function updateDashboardStats() {
    // Get real data from localStorage
    const projects = JSON.parse(localStorage.getItem('projects')) || [];
    const services = JSON.parse(localStorage.getItem('services')) || [];
    const messages = JSON.parse(localStorage.getItem('messages')) || [];
    
    // Get or initialize visits count
    let visits = parseInt(localStorage.getItem('siteVisits')) || 0;
    
    // Update the stats on dashboard
    document.getElementById('totalProjects').textContent = projects.length;
    document.getElementById('totalServices').textContent = services.length;
    document.getElementById('totalMessages').textContent = messages.length;
    document.getElementById('totalVisits').textContent = visits.toLocaleString('en-US');
}

// ===========================
// Initialize
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    updateDashboardStats();
    loadProjects();
    loadMessages();
});

// ===========================
// Handle Contact Form Submissions
// ===========================
// This function will be called from the main website
window.saveContactMessage = function(name, email, phone, message) {
    const newMessage = {
        id: messages.length > 0 ? Math.max(...messages.map(m => m.id)) + 1 : 1,
        name,
        email,
        phone: phone || 'غير متوفر',
        message,
        date: new Date().toISOString().split('T')[0]
    };
    
    messages.push(newMessage);
    localStorage.setItem('messages', JSON.stringify(messages));
};
