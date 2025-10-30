// main variables
var siteName = document.getElementById("siteName");
var siteUrl = document.getElementById("siteUrl");
var mainBtn = document.getElementById("mainBtn");
var ROW = document.getElementById("ROW");
var updateTaskBtn = document.getElementById("updateTaskBtn");

var tasks = [];
var updateIndex; 

// events
mainBtn.addEventListener("click", () => {
  addNewpro();
});

updateTaskBtn.addEventListener("click", () => {
  update();
});

// functions
function addNewpro() {
  var newtask = {
    site_name: siteName.value,
    site_Url: siteUrl.value,
    isCompleted: false
  };

  tasks.push(newtask);
  displayproduct();
  resetInput();
}

function resetInput() {
  siteName.value = "";
  siteUrl.value = "";
}

function displayproduct() {
  var cartona = "";

  for (var i = 0; i < tasks.length; i++) {
    cartona += `
      <tr>
        <td>${i + 1}</td>
        <td>${tasks[i].site_name}</td>
        <td>
          <a href="${tasks[i].site_Url}" target="_blank" class="btn btn-success">
            <i class="fa-solid fa-eye"></i> Visit
          </a>
        </td>
        <td>
          <button onclick="deletepro(${i})" class="btn btn-danger">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </td>
        <td>
          <button onclick="startUpdate(${i})" class="btn btn-outline-warning m-1">Update</button>
        </td>
      </tr>
    `;
  }

  ROW.innerHTML = cartona;
}

function deletepro(index) {
  tasks.splice(index, 1);
  displayproduct();
}


function startUpdate(index) {
  siteName.value = tasks[index].site_name;
  siteUrl.value = tasks[index].site_Url;
  updateIndex = index; 

  mainBtn.classList.add("d-none");
  updateTaskBtn.classList.remove("d-none");
}

function update() {
  tasks[updateIndex].site_name = siteName.value;
  tasks[updateIndex].site_Url = siteUrl.value;

  displayproduct();
  resetInput();

  mainBtn.classList.remove("d-none");
  updateTaskBtn.classList.add("d-none");
}
