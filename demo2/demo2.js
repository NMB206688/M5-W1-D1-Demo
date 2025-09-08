// A class component that renders "Hello <name>" using React.createElement (no JSX inside render)
class HelloMessage extends React.Component {
  render() {
    // React.createElement(tag, props, ...children)
    return React.createElement('div', null, 'Hello ', this.props.name);
  }
}

// Render the component and pass a prop
ReactDOM.render(
  React.createElement(HelloMessage, { name: 'Naveen' }), // prop "name"
  document.getElementById('hello-example')
);
