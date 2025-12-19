const pool = require('../config/database');

class Tournament {
  static async create(tournamentData) {
    const {
      name,
      game,
      dateTime,
      maxParticipants,
      entryFee,
      description,
      firstPlace,
      secondPlace,
      thirdPlace,
      manOfMatch,
      createdBy
    } = tournamentData;

    const query = `
      INSERT INTO tournaments 
      (name, game, date_time, max_participants, entry_fee, description, first_place, second_place, third_place, man_of_match, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await pool.execute(query, [
      name,
      game,
      dateTime,
      maxParticipants,
      entryFee,
      description,
      firstPlace,
      secondPlace,
      thirdPlace,
      manOfMatch,
      createdBy
    ]);

    return result;
  }

  static async getAll() {
    const query = 'SELECT * FROM tournaments ORDER BY date_time DESC';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async getById(tournamentId) {
    const query = 'SELECT * FROM tournaments WHERE id = ?';
    const [rows] = await pool.execute(query, [tournamentId]);
    return rows[0] || null;
  }

  static async update(tournamentId, tournamentData) {
    const {
      name,
      game,
      dateTime,
      maxParticipants,
      entryFee,
      description,
      firstPlace,
      secondPlace,
      thirdPlace,
      manOfMatch
    } = tournamentData;

    const query = `
      UPDATE tournaments 
      SET name = ?, game = ?, date_time = ?, max_participants = ?, entry_fee = ?, 
          description = ?, first_place = ?, second_place = ?, third_place = ?, man_of_match = ?
      WHERE id = ?
    `;

    const [result] = await pool.execute(query, [
      name,
      game,
      dateTime,
      maxParticipants,
      entryFee,
      description,
      firstPlace,
      secondPlace,
      thirdPlace,
      manOfMatch,
      tournamentId
    ]);

    return result;
  }

  static async delete(tournamentId) {
    const query = 'DELETE FROM tournaments WHERE id = ?';
    const [result] = await pool.execute(query, [tournamentId]);
    return result;
  }

  static async getByCreator(userId) {
    const query = 'SELECT * FROM tournaments WHERE created_by = ? ORDER BY date_time DESC';
    const [rows] = await pool.execute(query, [userId]);
    return rows;
  }

  static async addParticipant(tournamentId, userId) {
    const query = 'INSERT INTO tournament_participants (tournament_id, user_id) VALUES (?, ?)';
    const [result] = await pool.execute(query, [tournamentId, userId]);
    return result;
  }
}

module.exports = Tournament;
