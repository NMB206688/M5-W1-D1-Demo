// add function here
function formatName(user) {
  return user.firstName + ' ' + user.lastName; // join first and last
}

// create a user object
const user = {
  firstName: 'West',
  lastName: 'Cliff',
};

// use the function in JSX
const element = <h1>Hello, {formatName(user)}!</h1>;

// render into the root div from demo5-1.html
ReactDOM.render(element, document.getElementById('root'));
