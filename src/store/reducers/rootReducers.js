const initState = {
    users: [
        { id: 1, name: 'John' },
        { id: 2, name: 'Jane' }
    ]
}

const rootReducer = (state = initState, action) => {
    switch (action.type) {
        case 'DELETE_USER':
            console.log('Check action: ', action)
            let users = state.users;
            users = users.filter(item => item.id !== action.payload.id)
            return {
                ...state,
                users: users
            }
        case 'CREATE_USER':
            let id = Math.floor(Math.random() * 10000)
            let user = { id: id, name: `Random - ${id}` }
            return {
                ...state,
                users: [...state.users, user]
            }

        default:
    }
    return state;
}
export default rootReducer;