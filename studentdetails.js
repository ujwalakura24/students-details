let details = [];

const addBtn = document.getElementById("add-btn");
const close = document.getElementById("close");
const studentform = document.getElementById("student-form");
const submit = document.getElementById("submit-btn");

const name = document.getElementById("name");
const age = document.getElementById("age");

const phonenumber = document.getElementById("phonenumber");
const email = document.getElementById("email");

const display = document.getElementById("display-studentform");

addBtn.addEventListener("click", () => {
	studentform.showModal();
});
close.addEventListener("click", () => {
	studentform.close();
});

console.log(name);
submit.addEventListener("click", (event) => {
	event.preventDefault();
	const sex = document.querySelector("input[name='gender']:checked")?.value;
	details.push({
		name: name.value,
		age: age.value,
		sex: sex,
		phonenumber: phonenumber.value,
		email: email.value,
	});
	console.log(details);
	name.value = "";
	age.value = "";
	phonenumber.value = "";
	email.value = "";

	document.querySelectorAll("input[name='gender']").forEach((radio) => {
		radio.checked = false;
	});

	studentform.close();
	displayStudentDetails();
});

function displayStudentDetails() {
	display.innerHTML = "";

	details.forEach((items, index) => {
		const tr = document.createElement("tr");

		const tdName = document.createElement("td");
		const tdAge = document.createElement("td");
		const tdSex = document.createElement("td");
		const tdPhone = document.createElement("td");
		const tdEmail = document.createElement("td");

		tdName.textContent = items.name;
		tdAge.textContent = items.age;
		tdSex.textContent = items.sex;
		tdPhone.textContent = items.phonenumber;
		tdEmail.textContent = items.email;

		tr.appendChild(tdName);
		tr.appendChild(tdAge);
		tr.appendChild(tdSex);
		tr.appendChild(tdPhone);
		tr.appendChild(tdEmail);

		display.appendChild(tr);
	});
}
