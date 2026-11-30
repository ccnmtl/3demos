import assert from 'assert';
import {
    joinUrl,
    gcd,
    blockGeometry
} from '../src/utils.js';

describe('joinUrl', function() {
    it('joins two URLs',
       function() {
           assert.equal(
               joinUrl('https://example.org/', './image/path.png'),
               'https://example.org/image/path.png'
           );

           assert.equal(
               joinUrl('https://example.org/media/mathplayground',
                       './fonts/font.json'),
               'https://example.org/media/mathplayground/fonts/font.json'
           );

           assert.equal(
               joinUrl('https://example.org/media/mathplayground/',
                       './fonts/font.json'),
               'https://example.org/media/mathplayground/fonts/font.json'
           );
       });
});

describe('gcd', function() {
    it('should return the greatest common divisor of two numbers',
       function() {
           assert.equal(gcd(10, 100), 10);
           assert.equal(gcd(19048, 235232), 8);
           assert.equal(gcd(7, 5382), 1);
       });
});


describe('blockGeometry', function() {
    it('keeps constant string bounds independent', function() {
        const geometry = blockGeometry(() => 1, 0, 1, '0', '1');
        try {
            assert.ok(geometry.attributes.position.count > 0);
            assert.ok(Math.abs(geometry.volume - 1) < 1e-12);
        } finally {
            geometry.dispose();
        }
    });

    it('matches function bounds when both string bounds depend on x', function() {
        const strings = blockGeometry((x, y) => x + y, 0, 1, 'x', 'x + 1');
        const functions = blockGeometry((x, y) => x + y, 0, 1, x => x, x => x + 1);
        try {
            assert.ok(strings.attributes.position.count > 0);
            assert.ok(Number.isFinite(strings.volume));
            assert.equal(strings.volume, functions.volume);
            assert.deepEqual(
                strings.attributes.position.array,
                functions.attributes.position.array
            );
        } finally {
            strings.dispose();
            functions.dispose();
        }
    });
});
