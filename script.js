const divide = (a, b) => {
	return new Promise((resolve, reject) => {
		if (b === 0) {
			reject("Division by zero is not allowed.");
		} else {
			resolve(a / b);
		}
	});
};

const output = document.getElementById("output");

const showResult = (label, dividing, message, type) => {
	console.log(label);
	console.log(dividing);
	console.log(message);

	const div = document.createElement("div");
	div.className = "case " + type;
	div.innerHTML = "<h3>" + label + "</h3><ul><li>" + dividing + "</li><li>" + message + "</li></ul>";
	output.appendChild(div);
};

const runCase = (label, a, b) => {
	const dividing = "Dividing " + a + " by " + b + "...";

	divide(a, b)
		.then(
			(result) => {
				showResult(label, dividing, "Result: " + result, "success");
			},
			(error) => {
				showResult(label, dividing, "Error: " + error, "error");
			}
		);
};

runCase("Example 1", 10, 2);
runCase("Example 2", 10, 0);
runCase("Example 3", 25, 5);
runCase("Example 4", 7, 2);
runCase("Example 5", -20, 4);
runCase("Example 6", 0, 9);