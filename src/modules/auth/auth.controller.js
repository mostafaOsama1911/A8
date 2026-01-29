import { Router } from 'express'
import {  signup } from './auth.service.js';
import { createAuthor , Insertmultiple ,createbooks,insertlog, updatebooks,findBooksByGenre,findBooksByYear,findBooksWithSkipLimit,findBooksYearInteger } from "./auth.service.js";
const router = Router(); 
router.post("/signup", async (req, res, next) => {
    const result = await signup(req.body)
    return res.status(201).json({ message: "Done signup", result })
})
router.post("/collection/authors", async (req, res, next) => {
    const result = await createAuthor(req.body)
    return res.status(201).json({ message: "Done", result })
})
router.post("/books", async (req, res, next) => {
    const result = await createbooks(req.body)
    return res.status(201).json({ message: "Done", result })
})
router.post("/books/batch", async (req, res, next) => {
    const result = await Insertmultiple(req.body)
    return res.status(201).json({ message: "Done", result })
})
router.post("/logs", async (req, res, next) => {
    const result = await insertlog(req.body)
    return res.status(201).json({ message: "Done", result })
})
router.post("/:usertitle", async (req, res, next) => {
    const result = await updatebooks(req.params.usertitle,req.body)
    return res.status(201).json({ message: "Done", result })
})
// router.get("/books/title", async (req, res, next) => {
//     const result = await FindaBook(req.query.title)
//     return res.status(201).json({ message: "Done", result })
// })

router.get("/year", async (req, res, next) => {
    const result = await findBooksByYear(req.query.year)
    return res.status(201).json({ message: "Done", result })
})
router.get("/genre", async (req, res, next) => {
    const result = await findBooksByGenre(req.query.genre)
    return res.status(201).json({ message: "Done", result })
})
router.get("/skip-limit", async (req, res, next) => {
    const result = await findBooksWithSkipLimit(req.body)
    return res.status(201).json({ message: "Done", result })
})
router.get("/year-integer", async (req, res, next) => {
    const result = await findBooksYearInteger(req.body)
    return res.status(201).json({ message: "Done", result })
})
export default router