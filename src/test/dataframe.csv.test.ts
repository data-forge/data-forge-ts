import { assert, expect } from 'chai';
import 'mocha';
import { Index } from '../lib/index';
import { DataFrame } from '../lib/dataframe';
import { ArrayIterable } from '../lib/iterables/array-iterable';

describe('DataFrame csv', () => {

	it('can save empty data frame to csv', function () {

		var df = new DataFrame();
		var csvData = df.toCSV();
		assert.isString(csvData);
		expect(csvData.length).to.eql(0);
	});

	it('can save data frame to csv', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV();
		assert.isString(csvData);
		expect(csvData).to.eql(
			"Column1,Column2\r\n" +
			"A,1\r\n" +
			"B,2"
		);
	});
    
	it('can save dataframe to csv with no header', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ header: false });
		assert.isString(csvData);
		expect(csvData).to.eql(
			"A,1\r\n" +
			"B,2"
		);
	});

	it('can save dataframe to csv with custom delimiter', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ delimiter: ";" });
		assert.isString(csvData);
		expect(csvData).to.eql(
			"Column1;Column2\r\n" +
			"A;1\r\n" +
			"B;2"
		);
	});

	it('can save dataframe to csv with all fields quoted', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ quotes: true });
		assert.isString(csvData);
		expect(csvData).to.eql(
			'"Column1","Column2"\r\n' +
			'"A","1"\r\n' +
			'"B","2"'
		);
	});

	it('can save dataframe to csv with fields quoted per column', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ quotes: [true, false] });
		assert.isString(csvData);
		expect(csvData).to.eql(
			'"Column1",Column2\r\n' +
			'"A",1\r\n' +
			'"B",2'
		);
	});

	it('can save dataframe to csv with fields quoted by a function', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ quotes: (value: any, columnIndex: number) => columnIndex === 1 });
		assert.isString(csvData);
		expect(csvData).to.eql(
			'Column1,"Column2"\r\n' +
			'A,"1"\r\n' +
			'B,"2"'
		);
	});

	it('can save dataframe to csv with custom quote character', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ quotes: true, quoteChar: "'" });
		assert.isString(csvData);
		expect(csvData).to.eql(
			"'Column1','Column2'\r\n" +
			"'A','1'\r\n" +
			"'B','2'"
		);
	});

	it('can save dataframe to csv with custom escape character', function () {

        var df = new DataFrame([
            {
                Column1: 'say "hi"',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ escapeChar: "\\" });
		assert.isString(csvData);
		expect(csvData).to.eql(
			'Column1,Column2\r\n' +
			'"say \\"hi\\"",1\r\n' +
			'B,2'
		);
	});

	it('can save dataframe to csv with custom newline', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ newline: "\n" });
		assert.isString(csvData);
		expect(csvData).to.eql(
			"Column1,Column2\n" +
			"A,1\n" +
			"B,2"
		);
	});

	it('can save dataframe to csv skipping empty lines', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: '',
                Column2: ' ',
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ skipEmptyLines: "greedy" });
		assert.isString(csvData);
		expect(csvData).to.eql(
			"Column1,Column2\r\n" +
			"A,1\r\n" +
			"B,2"
		);
	});

	it('can save dataframe to csv with no header and other options', function () {

        var df = new DataFrame([
            {
                Column1: 'A',
                Column2: 1,
            },
            {
                Column1: 'B',
                Column2: 2,
            },
        ]);

		var csvData = df.toCSV({ header: false, delimiter: ";", quotes: true, newline: "\n" });
		assert.isString(csvData);
		expect(csvData).to.eql(
			'"A";"1"\n' +
			'"B";"2"'
		);
	});
});