let petData = JSON.parse(localStorage.getItem('petData')) || [];

document.getElementById('petForm').addEventListener('submit', function(e){
 e.preventDefault();
 const petRecord = { petName: petName.value, ownerName: ownerName.value, petType: petType.value, appointmentDate: appointmentDate.value };
 const index = document.getElementById('editIndex').value;
 if(index === '') petData.push(petRecord);
 else { petData[index] = petRecord; document.getElementById('editIndex').value=''; }
 localStorage.setItem('petData', JSON.stringify(petData));
 this.reset();
 renderTable();
});

function renderTable(){
 let table = document.getElementById('petTableBody');
 table.innerHTML='';
 petData.forEach((pet,index)=>{
 table.innerHTML += `<tr><td>${pet.petName}</td><td>${pet.ownerName}</td><td>${pet.petType}</td><td>${pet.appointmentDate}</td><td><button class='btn btn-warning btn-sm' onclick='editPet(${index})'>Edit</button> <button class='btn btn-danger btn-sm' onclick='deletePet(${index})'>Delete</button></td></tr>`;
 });
}

function editPet(index){
 const pet = petData[index];
 petName.value=pet.petName;
 ownerName.value=pet.ownerName;
 petType.value=pet.petType;
 appointmentDate.value=pet.appointmentDate;
 document.getElementById('editIndex').value=index;
}

function deletePet(index){
 petData.splice(index,1);
 localStorage.setItem('petData', JSON.stringify(petData));
 renderTable();
}
renderTable();
