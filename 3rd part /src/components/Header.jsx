const reactLogo = '/assets/react-core-concepts.png';

const reactDescription = ['Fundamental', 'Crucial', 'Core']

function genRandomDescription() {
  return Math.floor(Math.random() * reactDescription.length)
} 

const description = reactDescription[genRandomDescription()]

function Header() {
  return (
    <header>
      <img src={reactLogo} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {description} React concepts you will need for almost any app you are going to build!
      </p>
    </header>
  )
}

export default Header;