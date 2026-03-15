let employees = [];
let nextId = 1;
let isEditing = false;
const form = document.getElementById('employee-form');
const tbody = document.getElementById('employee-list');
const btnSubmit = document.getElementById('btn-submit');
const btnCancel = document.getElementById('btn-cancel');
const formTitle = document.getElementById('form-title');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const id = document.getElementById('edit-id').value;
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const dob = document.getElementById('dob').value;
    const position = document.getElementById('position').value;
    let isValid = true;
    document.querySelectorAll('.error-message').forEach(el => el.innerText = '');
    if(!fullname) {
        document.getElementById('error-fullname').innerText = "Họ và tên không được để trống";
        isValid = false;
    }
    if(!email) {
        document.getElementById('error-email').innerText = "Email không được để trống";
        isValid = false;
    } else if (!email.includes('@')) {
        document.getElementById('error-email').innerText = "Email không hợp lệ";
        isValid = false;
    }
    if(!dob) {
        document.getElementById('error-dob').innerText = "Ngày sinh không được để trống";
        isValid = false;
    }
    if(!position) {
        document.getElementById('error-position').innerText = "Chức vụ không được để trống";
        isValid = false;
    }
    if(!isValid) {
       return; 
    }  
    if(isEditing) {
        let index = employees.findIndex(emp => emp.id == id);
        employees[index] = { ...employees[index], fullname, email, dob, position };
        isEditing = false;
    } else {
        let newEmployee = {
            id: nextId++,
            fullname,
            email, 
            dob, 
            position
        };
        employees.push(newEmployee);
    }
    resetForm();
    renderTable();
});
function renderTable() {
    tbody.innerHTML = "";
    employees.forEach(emp => {
        let [y, m, d] = emp.dob.split('-');
        let formattedDate = `${d}/${m}/${y}`;
        let row = `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.fullname}</td>
                <td>${emp.email}</td>
                <td>${formattedDate}</td>
                <td>${emp.position}</td>
                <td>
                    <button class="btn-edit" onclick="editEmployee(${emp.id})">Sửa</button>
                    <button class="btn-delete" onclick="deleteEmployee(${emp.id})">Xóa</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    updateStats();
}
function deleteEmployee(id) {
    let emp = employees.find(e => e.id === id);
    if(confirm(`Bạn có chắc chắn muốn xóa nhân viên ${emp.fullname}?`)) {
        employees = employees.filter(e => e.id !== id);
        if(isEditing && document.getElementById('edit-id').value == id) {
            resetForm();
        }
        renderTable();
    }
}
function editEmployee(id) {
    let emp = employees.find(e => e.id === id);
    if(!emp) {
        return;
    } 
    isEditing = true;
    document.getElementById('edit-id').value = emp.id;
    document.getElementById('fullname').value = emp.fullname;
    document.getElementById('email').value = emp.email;
    document.getElementById('dob').value = emp.dob;
    document.getElementById('position').value = emp.position;
    formTitle.innerText = "Chỉnh Sửa Nhân Viên";
    btnSubmit.innerText = "Cập Nhật";
    btnCancel.style.display = "inline-block";
}
btnCancel.addEventListener('click', resetForm);
function resetForm() {
    isEditing = false;
    form.reset();
    document.getElementById('edit-id').value = "";
    document.querySelectorAll('.error-message').forEach(el => el.innerText = '');
    formTitle.innerText = "Thêm Nhân Viên Mới";
    btnSubmit.innerText = "Thêm Nhân Viên";
    btnCancel.style.display = "none";
}
function updateStats() {
    let total = employees.length;
    document.getElementById('count-badge').innerText = `${total} nhân viên`;
    document.getElementById('total-count').innerText = total;
}