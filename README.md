Mental-Arithmetic

Mental-Arithmetic is an interactive web-based educational game designed to help elementary school students practice and improve their mental arithmetic skills. The application provides a fast-paced environment where users must solve randomly generated math problems across different difficulty levels.

Features

The application dynamically generates math problems using the four basic arithmetic operations: addition, subtraction, multiplication, and division. Each problem is presented with four multiple-choice options, consisting of one correct answer and three plausible distractors. The user must select the correct answer before the 45-second timer runs out.

To ensure a suitable learning curve, the application features three difficulty levels: easy, medium, and difficult. The concept for the difficulty scaling was developed independently. The algorithm dynamically adjusts the range of the randomly generated numbers based on the selected level. For instance, in the easy level, multiplication and division problems are restricted to numbers up to 3, while addition and subtraction use numbers up to 35. This prevents students from being overwhelmed by large numbers during the early stages of learning. AI assistance was only used to verify the syntax of the complex conditional logic, ensuring that the intended restrictions were correctly implemented.

A significant portion of the application's logic is dedicated to generating the wrong answer options. For division problems, the distractors are also formatted with remainders to ensure consistency with the correct answer, preventing users from guessing the answer based on the format alone.

The game includes a live countdown timer. If the timer reaches zero before an answer is selected, the game automatically redirects the user to a results page. The results of each session, including the correct answer and whether the user was right or wrong, are handled using the browser's sessionStorage.

Technical Challenges and Solutions

A notable technical challenge in this project was the use of sessionStorage to pass data between different HTML pages. Since sessionStorage can only store data as strings, all numerical values and boolean states had to be explicitly converted using methods like .toString() before being saved. When retrieving the data on the results page, it was necessary to handle these values as strings and compare them accordingly. This required careful data management to ensure that the transition between the game page and the results page was seamless and error-free.

Development Notes and Credits

This project was developed with the assistance of AI tools, which were used as a learning companion and a debugging partner. The AI provided support in explaining technical concepts, such as the limitations of sessionStorage, and assisted in identifying syntax errors. It also helped in reviewing the overall code structure to ensure a smooth user experience.

The core idea of the game, the architecture of the difficulty scaling, and the logic for generating the mathematical problems and distractors were designed and implemented by the project author. This project reflects a commitment to creating engaging educational tools while continuously improving software development skills.
The AI was also used to generate the visual styling and CSS for the application, helping to create a polished and engaging user interface.
