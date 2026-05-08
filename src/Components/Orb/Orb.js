import React from 'react';
import styled from 'styled-components';

function LightBlueBackground() {

    const BackgroundStyled = styled.div`
        width: 100vw;
        height: 100vh;
        background-color: #B5EAAA; /* Full light blue background */
        position: fixed;
        top: 0;
        left: 0;
    `;

    return (
        <BackgroundStyled></BackgroundStyled>
    );
}

export default LightBlueBackground;
