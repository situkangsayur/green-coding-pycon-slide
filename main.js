import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/white.css'; // Start with a clean base
import './style.css'; // Custom overrides
import Reveal from 'reveal.js';
import Highlight from 'reveal.js/plugin/highlight/highlight';

const deck = new Reveal({
    plugins: [Highlight],
    slideNumber: true,
    hash: true,
    transition: 'slide', // none/fade/slide/convex/concave/zoom
});
deck.initialize();
