export interface LoginResponse {
    message: string;
    token:   string;
    user:    User;
}

export interface User {
    id:        number;
    firstName: string;
    lastName:  string;
    email:     string;
    role:      string;
    active:    boolean;
    createdAt: Date;
}
