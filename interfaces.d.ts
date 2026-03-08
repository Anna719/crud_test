interface User {
    name: string,
    email: string
}

interface ToDo {
    userId: string,
    categoryId: string | null,
    title: string,
    isCompleted: boolean,
    createdAt: Date
}

interface Category {
    userId: string,
    name: string, 
    color: string
}
