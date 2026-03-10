const express = require('express');
const router = express.Router();
const db = require('../db/db');


router.get('/', (request, response) => {
    const sqlQuery = "SELECT * FROM students";

    db.query(sqlQuery, (error, results) => {
        if (error) {
            return response.status(500).send({
                message: 'Database Error',
                error: error
            });
        }

        response.send({
            message: 'Students retrieved successfully',
            data: results
        });
    });
});


router.get('/:id', (request, response) => {
    const studentId = request.params.id;
    const sqlQuery = "SELECT * FROM students WHERE id = ?";

    db.query(sqlQuery, [studentId], (error, result) => {
        if (error) {
            return response.status(500).send({
                message: 'Database Error',
                error: error
            });
        }

        if (result.length === 0) {
            return response.status(404).send({
                message: 'Student not found',
                data: null
            });
        }

        response.send({
            message: 'Student found',
            data: result[0]
        });
    });
});


router.post('/', (request, response) => {
    const { name, class_room, major } = request.body;
    const sqlQuery = "INSERT INTO students (name, class_room, major) VALUES (?, ?, ?)";

    db.query(sqlQuery, [name, class_room, major], (error, result) => {
        if (error) {
            return response.status(500).send({
                message: 'Database Error',
                error: error
            });
        }

        response.status(201).send({
            message: 'Student created successfully',
            data: { id: result.insertId, name, class_room, major }
        });
    });
});


router.put('/:id', (request, response) => {
    const studentId = request.params.id;
    const { name, class_room, major } = request.body;


    const sqlQuery = "UPDATE students SET name = ?, class_room = ?, major = ? WHERE id = ?";

    db.query(sqlQuery, [name, class_room, major, studentId], (error, result) => {
        if (error) {
            return response.status(500).send({
                message: 'Database Error',
                error: error
            });
        }

        if (result.affectedRows === 0) {
            return response.status(404).send({
                message: 'Update failed: Student ID not found'
            });
        }

        response.send({
            message: 'Student updated successfully',
            data: { id: studentId, name, class_room, major }
        });
    });
});


router.delete('/:id', (request, response) => {
    const studentId = request.params.id;
    const sqlQuery = "DELETE FROM students WHERE id = ?";

    db.query(sqlQuery, [studentId], (error, result) => {
        if (error) {
            return response.status(500).send({
                message: 'Database Error',
                error: error
            });
        }

        if (result.affectedRows === 0) {
            return response.status(404).send({
                message: 'Delete failed: Student ID not found'
            });
        }

        response.send({
            message: 'Student deleted successfully'
        });
    });
});

module.exports = router;                                                                                