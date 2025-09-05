import React from 'react'
import Axios from 'axios'
import './ListUser.scss'
import { withRouter } from 'react-router-dom'


class ListUser extends React.Component {


    state = {
        ListUsers: []
    }

    async componentDidMount() {
        let res = await Axios.get('https://reqres.in/api/users?page=1', {
            headers: {
                'x-api-key': 'reqres-free-v1'
            }
        });
        this.setState({
            ListUsers: res && res.data && res.data.data ? res.data.data : []
        })
        console.log('Check data :', res.data);
    }
    // componentDidMount() {
    //     Axios.get('https://reqres.in/api/users?page=2', {
    //         headers: {
    //             'x-api-key': 'reqres-free-v1'
    //         }
    //     })

    //         .then(res => {
    //             console.log('Check data :', res.data);
    //         })
    //         .catch(error => {
    //             console.log('Fetch error:', error);
    //         });
    // }
    handleUserClick = (user) => {
        this.props.history.push(`/user/${user.id}`);
    }

    render() {
        let { ListUsers } = this.state;
        return (
            <div className='list-user-container'>
                <div className='tittle'>
                    Fetch all List Users
                </div>
                <div className='list-user-content'>
                    {ListUsers && ListUsers.length > 0 && ListUsers.map((item, index) => {
                        return (
                            <div className='child'
                                onClick={() => this.handleUserClick(item)}
                            >
                                {index + 1}. {item.first_name} {item.last_name}
                            </div>
                        )
                    })}
                </div>



            </div>
        );
    }
}

export default withRouter(ListUser);