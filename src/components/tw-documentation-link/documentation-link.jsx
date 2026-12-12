import {DOCS_ORIGIN} from '../../lib/service-endpoints';
import React from 'react';

const DocumentationLink = ({slug, children}) => (
    <a
        href={`${DOCS_ORIGIN}/${slug}`}
        target="_blank"
        rel="noopener noreferrer"
    >
        {children}
    </a>
);
export default DocumentationLink;
