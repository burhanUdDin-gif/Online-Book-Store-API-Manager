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
    const found = Book.filter(f => f.id === id);

    if(found.length === 0) {
        return res.status(404).json({message: "Book not found"});
    }

    res.json({found});
}

export const createBook = (req, res) => {
    const {title, price, stock, author, category, available=true} = req.body;
    if(!title || !price || !stock || !author || !category) {
        return res.json({message: "Field cannot be left empty"});
    }

    if(price <= 0) {
        return res.json({message: "price cannot be 0 or less then 0"})
    }
    if(stock < 0) {
        return res.json({message: "Stock cannot be less then 0"});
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
    res.status(201).json({newBook});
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
    const found = Book.find(book => book.id === id);

    if(!found) {
        return res.status(404).json({message: "Book not found"});
    }

    found.stock += 1;

    if(found.stock > 0) {
        found.available = true;
    }
    res.json({found})
}

export const deleteId = (req, res) => {
    const id = Number(req.params.id);
    const index = Book.find(book => book.id === id);

    if(!index) {
        return res.status(404).json({message: "Book not found"});
    }

    const deleteIndex = Book.splice(index, 1);
    res.json({
        message: "Book deleted Successfully",
        deleted: deleteIndex[0]
    })
}

export const largestPrice = (req, res) => {
    let maxItem = Book[0];
    for(let i = 0; i < Book.length; i++) {
        if(Book[i].price > maxItem.price) {
            maxItem = Book[i].price;
            return res.json({maxPrice: Book[i]})
        }
        else{
            return res.json({message: "Two or more books has same Largest Price"})
            
        }
    }

}

export const smallestPrice = (req, res) => {
    const cheap = Book.reduce((acc, curr) => {
        return Math.min(acc, curr.price)
    }, Infinity)
    res.json({cheap})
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