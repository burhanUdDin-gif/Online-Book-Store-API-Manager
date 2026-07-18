// CONTROLLER.JS FILE / CONTROLLER DIRECTORY

import { Book } from "./../model/book.js";

export const getAllBooks = (req, res) => {
    res.json({Book});
}

export const bySearch = (req, res) => {
    const {category, author, available} = req.query;

    let filtered = Book;

    if(category) {
        filtered = filtered.filter(book => book.category.toLowerCase() === category.toLowerCase());
        if(filtered.length === 0) {
            return res.status(404).json({message: "No Category found"});
        }
        res.json({filtered});
    }
    if(author) {
        filtered = filtered.filter(book => book.author.toLowerCase() === author.toLowerCase());
        if(filtered.length === 0) {
            return res.status(404).json({message: "No Author found"});
        }
        res.json({filtered});
    }
    if(available) {
        filtered = filtered.filter(book => book.available === (available==='true'));
        if(filtered.length === 0) {
            return res.status(404).json({message: "This status is not available"})
        }
        res.json({filtered});
    }
}

export const byId = (req, res) => {
    const id = Number(req.params.id);
    const found = Book.find(f => f.id === id);

    if(!found) {
        return res.status(404).json({message: "Book not found"});
    }

    res.json({
        success: true,
        data: found
    });
}

export const createBook = (req, res) => {
    const {title, price, stock, author, category, available=true} = req.body;
    if(!title || !price || !stock || !author || !category) {
        return res.status(400).json({message: "All fields are required"});
    }

    if(title.trim() === "" || author.trim() === "" || category.trim() === ""){
        return res.status(400).json({message: 
            "Title, Author and Category cannot be empty."
        });
    }
    if(price <= 0) {
        return res.json({message: "price must greater then 0"})
    }
    if(stock < 0) {
        return res.json({message: "Stock cannot be negative"});
    }

    let newBook = {
        id: Book.length + 1,
        title,
        author,
        price,
        stock,
        category,
        available
    }

    Book.push(newBook);
    res.status(201).json({
        success: true,
        message: "Book added successfully.",
        data: newBook
    });
}

export const updateBook = (req, res) => {
    const id = Number(req.params.id);
    const {title, author, price, category, stock, available = true} = req.body;
    const found = Book.find(book => book.id === id);
    if(!found) {
        return res.status(404).json({message: "Book not found"});
    }
    if(!title || !author || !price || !category || !stock ) {
        return res.status(400).json({message: "Field cannot be left empty"});
    }

    found.title = req.body.title ?? found.title;
    found.author = req.body.author ?? found.author;
    found.price = req.body.price ?? found.price;
    found.category = req.body.category ?? found.category;
    found.stock = req.body.stock ?? found.stock;
    found.available = req.body.available ?? found.available;

    res.json({found});

}

export const bookSell = (req, res) => {
    const id = Number(req.params.id);
    const found = Book.find(book => book.id === id);

    if(!found) {
        return res.status(404).json({message: "Book not found"});
    }

    if(found.stock <= 0 || found.available === false) {
        return res.status(400).json({message: "Book out of stock"})
    }
    
    found.stock = found.stock - 1;
    if(found.stock === 0) {
        found.available = false;
    }
    res.json({found});
}

export const restockBook = (req, res) => {
    const id = Number(req.params.id);
    const {quantity} = req.body;

    const found = Book.find(book => book.id === id);

    if(!found) {
        return res.status(404).json({message: "Book not found"});
    }

    if(!quantity) {
        res.status(400).json({
            message: "Quantity must be greater than 0."
        });
    }
    found.stock += quantity;

    if(found.stock > 0) {
        found.available = true;
    }
    res.json({
        success: true,
        message: "Book restocked",
        data: found
    });
}

export const deleteId = (req, res) => {
    const id = Number(req.params.id);
    const index = Book.findIndex(book => book.id === id);

    if(index === -1) {
        return res.status(404).json({message: "Book not found"});
    }

    const deleteBook = Book.splice(index, 1);
    res.json({
        success: true,
        message: "Book deleted Successfully",
        deleted: deleteBook[0]
    });
}

export const largestPrice = (req, res) => {
    if(Book.length === 0) {
        return res.status(404).json({
            message: "No books available"
        });
    }

    let expensiveBook = Book[0];
    for(let i = 0; i < Book.length; i++) {
        if(Book[i].price > expensiveBook.price) {
            expensiveBook = Book[i];
        }
    }
    res.json({
        success: true,
        data: expensiveBook
    });

}

export const smallestPrice = (req, res) => {

    if(Book.length === 0) {
        return res.status(404).json({
            message: "No books available"
        });
    }

    const cheapBook = Book.reduce((min, current) => {

        return current.price < min.price ? current : min;

    });
    res.json({
        success: true,
        data: cheapBook
    });
}


export const totalInventory = (req, res) => {
    const total = Book.reduce((acc, curr) => {
        return acc + (curr.price * curr.stock)
    }, 0)

    res.json({inventoryValue: total})
}

export const lowStock = (req, res) => {
    const low = Book.filter(book => book.stock < 5);
    if(low.length > 0) {
        return res.json({message: low})
    }else{
        return res.json({message: "Nothing is in low stock"})
    }
}

export const statistics = (req, res) => {
    const totalBooks = Book.length;

    const availableBooks = Book.filter(book => book.stock > 0).length;
    const unavailableBooks = Book.filter(book => book.stock === 0).length;
    const categories = new Set(Book.map(book => book.category)).size;

    const stats = {
        totalBooks,
        availableBooks,
        unavailableBooks,
        categories
    };

    res.json(stats);
}