import React from 'react'
import { withRouter } from 'react-router-dom';
import axios from 'axios';


class DetailUser extends React.Component {

    state = {
        user: {}
    }

    async componentDidMount() {
        if (this.props.match && this.props.match.params) {
            let id = this.props.match.params.id;
            let res = await axios.get(`https://reqres.in/api/users/${id}`, {
                headers: {
                    'x-api-key': 'reqres-free-v1'
                }
            });
            this.setState({
                user: res && res.data && res.data.data ? res.data.data : {}
            });
            console.log('User details:', res);
        }
    }
    handleButtonBack = () => {
        this.props.history.push('/user');
    }
    render() {
        let { user } = this.state;
        let isEmptyObj = Object.keys(user).length === 0;
        console.log('Check props :', this.props);
        return (
            <div>
                This is Detail User Page with id = {this.props.match.params.id}
                {isEmptyObj === false &&
                    <div>
                        <div>Full Name: {user.first_name} {user.last_name}</div>
                        <div>Email: {user.email}</div>
                        <div><img src={user.avatar} /></div>
                        <div> <button onClick={() => this.handleButtonBack()}>Back</button></div>

                    </div>
                }
            </div>
        );
    }
}

export default withRouter(DetailUser);