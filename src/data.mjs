const PORT = process.env.PORT || 3000;


const users = [
    {
        id: "1",
        name: "John Doe"
    },
    {
        id: "2",
        name: "Jane Doe"
    },
    {
        id: "3",
        name: "Peter Pan"
    },
    {
        id: "4",
        name: "Mary Poppins"
    },
    {
        id: "5",
        name: "Harry Potter"
    },
    {
        id: "6",
        name: "Hermione Granger"
    },
    {
        id: "7",
        name: "Ron Weasley"
    },
    {
        id: "8",
        name: "Draco Malfoy"
    },
    {
        id: "9",
        name: "Snape Snape"
    },
    {
        id: "10",
        name: "Dumbledore Dumbledore"
    }
]

const articles = [
    {
        id: "1",
        title: "Introduction to JavaScript"
    },
    {
        id: "2",
        title: "Understanding Node.js"
    },
    {
        id: "3",
        title: "Getting Started with Express"
    },
    {
        id: "4",
        title: "RESTful API Design"
    },
    {
        id: "5",
        title: "Working with Middleware"
    },
    {
        id: "6",
        title: "Asynchronous JavaScript"
    },
    {
        id: "7",
        title: "Error Handling in Express"
    },
    {
        id: "8",
        title: "Testing with Vitest"
    },
    {
        id: "9",
        title: "HTTP Status Codes Explained"
    },
    {
        id: "10",
        title: "Building Full-Stack Applications"
    }
]

export { PORT, users, articles }