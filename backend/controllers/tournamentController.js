const Tournament = require('../models/Tournament');

// Create tournament
exports.create = async (req, res) => {
  try {
    const { name, game, dateTime, maxParticipants, entryFee, description, firstPlace, secondPlace, thirdPlace, manOfMatch } = req.body;

    // Validation
    if (!name || !game || !dateTime || !maxParticipants) {
      return res.status(400).json({ error: 'Required fields missing' });
    }

    const tournamentData = {
      name,
      game,
      dateTime,
      maxParticipants,
      entryFee,
      description: description || '',
      firstPlace: firstPlace || 0,
      secondPlace: secondPlace || 0,
      thirdPlace: thirdPlace || 0,
      manOfMatch: manOfMatch || 0,
      createdBy: req.user.userId
    };

    const result = await Tournament.create(tournamentData);

    res.status(201).json({
      message: 'Tournament created successfully',
      tournamentId: result.insertId
    });
  } catch (error) {
    console.error('Create tournament error:', error);
    res.status(500).json({ error: 'Failed to create tournament', message: error.message });
  }
};

// Get all tournaments
exports.getAll = async (req, res) => {
  try {
    const tournaments = await Tournament.getAll();
    res.json({ tournaments });
  } catch (error) {
    console.error('Get tournaments error:', error);
    res.status(500).json({ error: 'Failed to fetch tournaments', message: error.message });
  }
};

// Get tournament by ID
exports.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const tournament = await Tournament.getById(id);

    if (!tournament) {
      return res.status(404).json({ error: 'Tournament not found' });
    }

    res.json({ tournament });
  } catch (error) {
    console.error('Get tournament error:', error);
    res.status(500).json({ error: 'Failed to fetch tournament', message: error.message });
  }
};

// Update tournament
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, game, dateTime, maxParticipants, entryFee, description, firstPlace, secondPlace, thirdPlace, manOfMatch } = req.body;

    // Check if tournament exists
    const tournament = await Tournament.getById(id);
    if (!tournament) {
      return res.status(404).json({ error: 'Tournament not found' });
    }

    // Check if user is the creator
    if (tournament.created_by !== req.user.userId) {
      return res.status(403).json({ error: 'Unauthorized to update this tournament' });
    }

    const tournamentData = {
      name: name || tournament.name,
      game: game || tournament.game,
      dateTime: dateTime || tournament.date_time,
      maxParticipants: maxParticipants || tournament.max_participants,
      entryFee: entryFee || tournament.entry_fee,
      description: description !== undefined ? description : tournament.description,
      firstPlace: firstPlace !== undefined ? firstPlace : tournament.first_place,
      secondPlace: secondPlace !== undefined ? secondPlace : tournament.second_place,
      thirdPlace: thirdPlace !== undefined ? thirdPlace : tournament.third_place,
      manOfMatch: manOfMatch !== undefined ? manOfMatch : tournament.man_of_match
    };

    await Tournament.update(id, tournamentData);

    res.json({ message: 'Tournament updated successfully' });
  } catch (error) {
    console.error('Update tournament error:', error);
    res.status(500).json({ error: 'Failed to update tournament', message: error.message });
  }
};

// Delete tournament
exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if tournament exists
    const tournament = await Tournament.getById(id);
    if (!tournament) {
      return res.status(404).json({ error: 'Tournament not found' });
    }

    // Check if user is the creator
    if (tournament.created_by !== req.user.userId) {
      return res.status(403).json({ error: 'Unauthorized to delete this tournament' });
    }

    await Tournament.delete(id);

    res.json({ message: 'Tournament deleted successfully' });
  } catch (error) {
    console.error('Delete tournament error:', error);
    res.status(500).json({ error: 'Failed to delete tournament', message: error.message });
  }
};

// Get tournaments by creator
exports.getByCreator = async (req, res) => {
  try {
    const tournaments = await Tournament.getByCreator(req.user.userId);
    res.json({ tournaments });
  } catch (error) {
    console.error('Get creator tournaments error:', error);
    res.status(500).json({ error: 'Failed to fetch tournaments', message: error.message });
  }
};

// Join tournament
exports.join = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    // Check if tournament exists
    const tournament = await Tournament.getById(id);
    if (!tournament) {
      return res.status(404).json({ error: 'Tournament not found' });
    }

    // Check if user is the creator (can't join own tournament)
    if (tournament.created_by === userId) {
      return res.status(400).json({ error: 'Cannot join your own tournament' });
    }

    // Check if tournament is in the future
    const tournamentDate = new Date(tournament.date_time);
    if (tournamentDate <= new Date()) {
      return res.status(400).json({ error: 'Cannot join past tournaments' });
    }

    // Add participant
    await Tournament.addParticipant(id, userId);

    res.json({ 
      message: 'Successfully joined tournament',
      tournamentName: tournament.name
    });
  } catch (error) {
    console.error('Join tournament error:', error);
    
    // Handle duplicate entry error
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'You have already joined this tournament' });
    }
    
    res.status(500).json({ error: 'Failed to join tournament', message: error.message });
  }
};
