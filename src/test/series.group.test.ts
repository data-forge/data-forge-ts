import { assert, expect } from 'chai';
import 'mocha';
import { Series, Index } from '../index';
import { ArrayIterable } from '../lib/iterables/array-iterable';

describe('Series group', () => {
    
	it('can group by value', () =>  {

		var series = new Series({
			index:  [0, 1, 2, 3, 4, 5, 6],
			values: [1, 2, 2, 3, 2, 3, 5],
		});

        var grouped = series.groupBy((value, index) => value);
		expect(grouped.count()).to.eql(4);

		var group1 = grouped.skip(0).first();
		expect(group1.toPairs()).to.eql([
			[0, 1],
		]);

		var group2 = grouped.skip(1).first();
		expect(group2.toPairs()).to.eql([
			[1, 2],
			[2, 2],
			[4, 2],
		]);

		var group3 = grouped.skip(2).first();
		expect(group3.toPairs()).to.eql([
			[3, 3],
			[5, 3],
		]);

		var group4 = grouped.skip(3).first();
		expect(group4.toPairs()).to.eql([
			[6, 5],
		]);
    });

    it('group by preserves index', () => {
		var series = new Series({
			index:  [10, 20, 30, 40, 50, 60, 70],
			values: [1,  2,  2,  3,  2,  3,  5],
		});

        var grouped = series.groupBy(value => value);

        expect(grouped.at(0)!.getIndex().toArray()).to.eql([10]);
        expect(grouped.at(1)!.getIndex().toArray()).to.eql([20, 30, 50]);
        expect(grouped.at(2)!.getIndex().toArray()).to.eql([40, 60]);
        expect(grouped.at(3)!.getIndex().toArray()).to.eql([70]);
    });

    it('can group by the name of an object property', () => {
        var series = new Series([{ word: 'constructor' }, { word: 'the' }, { word: '__proto__' }, { word: 'constructor' }, { word: '__proto__' }]);

        var grouped = series.groupBy(row => row.word);

        expect(grouped.count()).to.eql(3);
        expect(grouped.at(0)!.toPairs()).to.eql([[0, { word: 'constructor' }], [3, { word: 'constructor' }]]);
        expect(grouped.at(1)!.toPairs()).to.eql([[1, { word: 'the' }]]);
        expect(grouped.at(2)!.toPairs()).to.eql([[2, { word: '__proto__' }], [4, { word: '__proto__' }]]);
    });
    
	it('can group sequential duplicates and take first index', () =>  {

		var series = new Series({ 
			index:  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			values: [1, 1, 2, 3, 3, 3, 5, 6, 6, 7],
		});

		var collapsed = series.groupSequentialBy()
            .select(window => [window.getIndex().first(), window.first()])
            .withIndex(pair => pair[0])
			.select(pair => pair[1]);

		expect(collapsed.toPairs()).to.eql([
			[0, 1],
			[2, 2],
			[3, 3],
			[6, 5],
			[7, 6],
			[9, 7],
		]);
	});

	it('can group sequential duplicates and take last index', () =>  {

		var series = new Series({ 
			index:  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			values: [1, 1, 2, 3, 3, 3, 5, 6, 6, 7],
		});

		var collapsed = series.groupSequentialBy()
            .select(window => [window.getIndex().last(), window.last()])
            .withIndex(pair => pair[0])
            .select(pair => pair[1]);

		expect(collapsed.toPairs()).to.eql([
			[1, 1],
			[2, 2],
			[5, 3],
			[6, 5],
			[8, 6],
			[9, 7],
		]);
	});

	it('can group sequential with custom selector', () =>  {

		var series = new Series({ 
			index:  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
			values: [{ A: 1 }, { A: 1 }, { A: 2 }, { A: 3 }, { A: 3 }, { A: 3 }, { A: 5 }, { A: 6 }, { A: 6 }, { A: 7 }],
		});

		var collapsed = series.groupSequentialBy(value => value.A)
            .select(window => [window.getIndex().last(), window.last().A])
            .withIndex(pair => pair[0])
            .select(pair => pair[1]);

		expect(collapsed.toPairs()).to.eql([
			[1, 1],
			[2, 2],
			[5, 3],
			[6, 5],
			[8, 6],
			[9, 7],
		]);
	});    
});