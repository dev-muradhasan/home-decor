import React from 'react';
import { useRouteError } from 'react-router';



const ErrorPage = () => {
    const error = useRouteError()

    console.log(error);

    return (
      <div>
        <h1>Error Page</h1>
        <p>{error.statusText}</p>
        <p>{error.message}</p>
        <pre>{JSON.stringify(error, null, 2)}</pre>
      </div>
    );
};

export default ErrorPage;

