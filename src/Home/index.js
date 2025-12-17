import {Component} from 'react'
import './index.css'

class Home extends Component {
  state = {activeButton: 'english'}

  onChangelanguage = language => {
    this.setState({activeButton: language})
  }

  render() {
    const {languageGreetingsList} = this.props
    const {activeButton} = this.state
    const activeImage = languageGreetingsList.find(
      each => each.imageAltText === activeButton,
    )
    return (
      <div className="home-bg-container">
        <h1>Multilingual Greetings</h1>
        <ul className="buttons-div">
          <li className="list">
            <button
              type="button"
              className={
                activeButton === 'english' ? 'active-button' : 'button'
              }
              onClick={() => this.onChangelanguage('english')}
            >
              English
            </button>
          </li>
          <li className="list">
            <button
              type="button"
              className={activeButton === 'tamil' ? 'active-button' : 'button'}
              onClick={() => this.onChangelanguage('tamil')}
            >
              Tamil
            </button>
          </li>
          <li className="list">
            <button
              type="button"
              className={activeButton === 'telugu' ? 'active-button' : 'button'}
              onClick={() => this.onChangelanguage('telugu')}
            >
              Telugu
            </button>
          </li>
        </ul>
        <img
          className="image"
          key={languageGreetingsList[0].id}
          src={activeImage.imageUrl}
          alt={activeImage.imageAltText}
        />
      </div>
    )
  }
}
export default Home
