import { UserDAO } from '../dao/user.dao.js';

const userDAO = new UserDAO();

export class UserRepository {
    async getUserById(id) {
        const userById = await userDAO.findById(id);  
        return userById;
    }

    async getUserByEmail(email) {
        const userByEmail = await userDAO.findOne({ email });
        return userByEmail;
    }

    async createUser(data) {
        const creaUser = await userDAO.create(data);
        return creaUser;
    }
}