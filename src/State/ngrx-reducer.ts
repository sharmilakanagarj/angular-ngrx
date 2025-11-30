import { log } from "console";
import { loadUsersFailure, loadUsersSuccess, loginUser } from "./ngrx-action";
import { User } from "./store";
import { createReducer, on } from "@ngrx/store";

export const initalState: User[] = [
    {
        id: 1,
        name: 'Leanne Graham',
        userName: 'Bret',
        email: 'Bret123@gmail.com'
    },
    {
        id: 2,
        name: 'Ervin Howell',
        userName: 'Antonette',
        email: 'Ervin678@gmail.com'
    },
    {
        id: 3,
        name: 'Clementine Bauch',
        userName: 'Samantha',
        email: 'Clementine356@gmail.com'
    },
    {
        id: 4,
        name: 'Patricia Lebsack',
        userName: 'Karianne',
        email: 'Patricia234@gmail.com'
    }
    
];

export const storeReducer = createReducer(
  initalState, on(loadUsersSuccess, (state, { users }) => {
    console.log('load user sucessfully', users);
    return [...state, ...users];  
  }),
  on(loadUsersFailure, (state, { error }) => {
    console.error('Load Users Failed:', error);
    return state;
  }),
 on(loginUser, (state, action) => {

    const isvaliduser = state.find(
      user => user.userName === action.userName && user.email === action.email
    );

    if (isvaliduser) {
      console.log('Login Successful for user:', action.userName);

      const alreadyExists = state.some(
        user => user.userName === action.userName && user.email === action.email
      );

      if (!alreadyExists) {
        return [
          ...state,
          {
            id: state.length + 1,
            name: action.userName,
            userName: action.userName,
            email:action.email
          }
        ];
      }
    } else {
      console.log('Login Failed for user:', action.userName);
    }

    return state;
  })
); 