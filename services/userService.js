import UserModel from '../models/UserModel.js';
import supabase from '../config/supabase.js';

class UserService {

    static async register(userData) {
        try {
            const { name, email, password, phone } = userData;
        
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email,
                password,
            });

            if (authError) {
                return {
                    success: false,
                    message: authError.message
                };
            }

            const userId = authData.user.id;
            try {
                await UserModel.createUser({ id: userId, name, email, phone });
            } catch (dbError) {
                console.error("Error creating user profile:", dbError);
                
            }
            
            const userProfile = await UserModel.getUserById(userId);
            
            return {
                success: true,
                data: {
                    user: userProfile || { id: userId, name, email, phone },
                    token: authData.session?.access_token || null
                },
                message: 'User registered successfully. Check email for verification if enabled in Supabase.'
            };
        } catch (error) {
            throw new Error(`Error registering user: ${error.message}`);
        }
    }
    

    static async login(email, password) {
        try {
            const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (authError) {
                return {
                    success: false,
                    message: 'Invalid credentials or user not found'
                };
            }

            const userId = authData.user.id;
            
            const userProfile = await UserModel.getUserById(userId);
            
            return {
                success: true,
                data: {
                    user: userProfile || { id: userId, email },
                    token: authData.session.access_token
                },
                message: 'Login successful'
            };
        } catch (error) {
            throw new Error(`Error logging in: ${error.message}`);
        }
    }

    static async getCurrentUser(userId, reqUser = null) {
        try {
            const user = await UserModel.getUserById(userId);
            if (!user) {
                
                if (reqUser) {
                    return {
                        success: true,
                        data: {
                            id: reqUser.id,
                            email: reqUser.email,
                            name: reqUser.user_metadata?.name || 'User',
                            phone: reqUser.phone || null,
                            warning: 'Public profile incomplete'
                        }
                    };
                }
                
                return {
                    success: false,
                    message: 'User profile not found in public database. Please register again or contact support.'
                };
            }
            
            return {
                success: true,
                data: user
            };
        } catch (error) {
            throw new Error(`Error fetching user: ${error.message}`);
        }
    }
}

export default UserService;