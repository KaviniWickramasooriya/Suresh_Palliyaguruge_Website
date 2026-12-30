import Button from '../components/Button';
export default function NotFound() {
  return <main id="main" tabIndex={-1} className="page-head notfound"><h1>Out of frame.</h1><p>This page does not exist.</p><Button to="/">Return home</Button></main>;
}
