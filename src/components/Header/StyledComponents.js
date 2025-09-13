import styled from "styled-components";

export const ContactBanner = styled.div`
    background-color: #f9f9f9;
    padding: 22px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;

    @media (max-width: 600px) {
        flex-direction: column;
        padding: 20px 15px;
        text-align: center;
    }
`;

export const SocialContainer = styled.div`
    display: flex;
    gap: 25px;

    a {
    color: #333;
    font-size: 28px;
    transition: color 0.3s ease;

    &:hover,
    &:focus {
        color: #0073b1; /* LinkedIn blue as hover example */
        outline: none;
    }
    }

    @media (max-width: 600px) {
    justify-content: center;
    gap: 18px;

    a {
        font-size: 24px;
    }
    }

    @media (min-width: 601px) and (max-width: 1024px) {
    gap: 22px;

    a {
        font-size: 26px;
    }
    }
`;

export const Link = styled.a`
    text-decoration: none;
`;

export const Mail = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
    font-size: 18px;
    color: #555;

    svg {
        font-size: 22px;
        color: #d44638; /* Gmail red */
    }

    a {
        color: #555;
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover,
        &:focus {
        color: #d44638;
        outline: none;
        }
    }

    @media (max-width: 600px) {
        justify-content: center;
        font-size: 16px;

        svg {
        font-size: 20px;
        }
    }

    @media (min-width: 601px) and (max-width: 1024px) {
        font-size: 17px;

        svg {
        font-size: 21px;
        }
    }
`;

export const Phone = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
    font-size: 18px;
    color: #555;

    svg {
        font-size: 22px;
        color: #25d366; /* WhatsApp green recognizable for phone */
    }

    a {
        color: #555;
        text-decoration: none;
        transition: color 0.3s ease;

        &:hover,
        &:focus {
        color: #25d366;
        outline: none;
        }
    }

    @media (max-width: 600px) {
        justify-content: center;
        font-size: 16px;

        svg {
        font-size: 20px;
        }
    }

    @media (min-width: 601px) and (max-width: 1024px) {
        font-size: 17px;

        svg {
        font-size: 21px;
        }
    }
`;
