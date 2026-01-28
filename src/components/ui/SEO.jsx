import { Helmet } from 'react-helmet-async';

export const SEO = ({ title, description }) => {
    return (
        <Helmet>
            <title>{title}</title>
            <meta name='description' content={description} />
            <meta property='og:type' content='website' />
            <meta property='og:title' content={title} />
            <meta property='og:description' content={description} />
            {/* <meta property='og:image' content='/og-image.png' />  Add this if you have an image */}
            <meta name='twitter:creator' content='@MuhammadRehan' />
            <meta name='twitter:card' content='summary_large_image' />
            <meta name='twitter:title' content={title} />
            <meta name='twitter:description' content={description} />
        </Helmet>
    );
};
