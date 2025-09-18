import React from 'react';

interface ResultBinarioProps {
    result: string | null;
}

const ResultBinario: React.FC<ResultBinarioProps> = ({ result }) => {
    if (!result) return null;

    return (
        <div style={{ marginTop: '2em' }}>
            {result}
        </div>
    );
};

export default ResultBinario;
