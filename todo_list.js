"use strict";

const getElement = selector => document.querySelector(selector);

const usersUrl = "https://jsonplaceholder.typicode.com/users";
const todosUrl = "https://jsonplaceholder.typicode.com/todos/?userId=";

const loadUsers = async () => {
    try {
        const response = await fetch(usersUrl);
        const users = await response.json();

        let html = "";

        for (let user of users) {
            html += `<option value="${user.id}">${user.name}</option>`;
        }

        getElement("#users").innerHTML = html;

        // Display the to-do list for the first user when the app loads
        if (users.length > 0) {
            displayTodos(users[0].id);
        }
    } catch (error) {
        getElement("#list tbody").innerHTML =
            `<tr><td colspan="2">Unable to load users.</td></tr>`;
    }
};

const displayTodos = async userId => {
    try {
        const response = await fetch(todosUrl + userId);
        const todos = await response.json();

        let html = "";

        for (let todo of todos) {
            html += `
                <tr>
                    <td>${todo.title}</td>
                    <td>${todo.completed}</td>
                </tr>
            `;
        }

        getElement("#list tbody").innerHTML = html;
    } catch (error) {
        getElement("#list tbody").innerHTML =
            `<tr><td colspan="2">Unable to load to-do items.</td></tr>`;
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Load the users into the dropdown
    loadUsers();

    // When the user changes, display that user's to-do items
    getElement("#users").addEventListener("change", () => {
        const userId = getElement("#users").value;
        displayTodos(userId);
    });
});