const express = require('express');
const router = express.Router();
const {
    getAllIncidents,
    getIncidentById,
    createIncident,
    updateIncident,
    deleteIncident
} = require('../controllers/incidentController');

// Routes mapped for CRUD operations & filtering (Step 6)
router.route('/')
    .get(getAllIncidents)      // GET /api/items  OR  GET /api/items?category=...
    .post(createIncident);     // POST /api/items

router.route('/:id')
    .get(getIncidentById)      // GET /api/items/:id (Read One)
    .put(updateIncident)       // PUT /api/items/:id (Update Record)
    .patch(updateIncident)     // PATCH /api/items/:id (Partial Update Record)
    .delete(deleteIncident);   // DELETE /api/items/:id (Delete Record)

module.exports = router;
