import React from 'react'
import { withRouter } from 'react-router-dom'
import Color from '../HOC/Color'
import logo from '../../assets/images/images.jpg'
import { connect } from 'react-redux'

class Home extends React.Component {

    // componentDidMount() {
    //     console.log('Props:', this.props)
    //     setTimeout(() => {
    //         this.props.history.push('/todo')
    //     }, 5000);
    // }

    handleDeleteUser(item) {
        console.log('delete: ', item)
        this.props.deleteUserRedux(item)
    }

    handleCreateUser(item) {
        this.props.createUserRedux(item)
    }

    render() {
        console.log('check props redux:', this.props)
        let listUsers = this.props.dataRedux
        return (
            <>
                <div>
                    Home Page
                </div>
                <div>
                    <img src={logo} />
                </div>
                <div>
                    {listUsers && listUsers.length > 0 &&
                        listUsers.map((item, index) => {
                            return (<div key={item.id}>
                                {index + 1} - {item.name}
                                &nbsp; <span onClick={() => this.handleDeleteUser(item)}>x</span>

                            </div>)
                        })
                    }
                </div>
                <button onClick={() => this.handleCreateUser()}>Add new</button>
            </>
        )
    }
}

const mapStateToProps = (state) => { //lấy dữ liệu từ redux
    return {
        dataRedux: state.users
    }
}

const mapDispatchToProps = (dispatch) => { //gửi dữ liệu lên redux
    return {
        deleteUserRedux: (userDelete) => dispatch({ type: 'DELETE_USER', payload: userDelete })
        , createUserRedux: (userCreate) => dispatch({ type: 'CREATE_USER', payload: userCreate })
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(Color(Home));
