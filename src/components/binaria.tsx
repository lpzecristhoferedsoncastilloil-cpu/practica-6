import React, { useState } from 'react';
import ResultBinario from './resultbinario';

const Binaria: React.FC = () => {
    const [arrayText, setArrayText] = useState('');
    const [searchText, setSearchText] = useState('');
    const [result, setResult] = useState<string | null>(null);

    const getArray = () => {
        return arrayText
            .split(/\s+/)
            .map((item) => item.trim())
            .filter((item) => item.length > 0);
    };

    const simpleSearch = (arr: string[], target: string) => {
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === target) {
                return i;   
            }
        }
        return -1;
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const arr = getArray();
        const idx = simpleSearch(arr, searchText.trim());
        if (idx !== -1) {
            setResult(`La palabra "${searchText}" fue encontrada en la posición ${idx + 1}.`);
        } else {
            setResult(`La palabra "${searchText}" no fue encontrada.`);
        }
    };

    return (
        <div>
            <h2></h2>
            <form onSubmit={handleSearch}>
                <div>
                    <label>párrafos: </label>
                    <textarea
                        rows={6}
                        value={arrayText}
                        onChange={(e) => setArrayText(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>
                <div>
                    <label>palabra para buscar: </label>
                    <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                </div>
                <button type="submit">Buscar</button>
            </form>
            <ResultBinario result={result} />
        </div>
    );
};

export default Binaria;
