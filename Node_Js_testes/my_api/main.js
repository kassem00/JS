
/**
 * store and retie user from file **
 * get user by id
 * find user by id 
 * so i have to resolve this problem 
 * user will send only name and password , password will be hashed also 
 * if i want to store the id it have to be stored in sorted way 
 * 
 *******************************
 * do CRUD opertions all of theme 
 * but user with no emali validation in memory
 * authertation part
 * authentaction mimic jwt 
 * 
 */
import http from 'http';
import url, { fileURLToPath } from 'url';
import path from 'path';
import * as api from './api.js';
import * as auth from './auth.js';

const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (req, res) => {
  api.logger(req, res, () => {
    api.InternalServerErrorHandler(req, res, () => {
      if (req.method === 'GET') {
        switch (req.url) {
          case req.url.match(/\/api\/user\/\d+$/):
            api.UserApi(req, res);
            break;
          case '/api/users/':
            api.getAllUsersHandler(req, res);
            break;
          case '/api/cart/':
            api.cartHandler(req, res); // Protected cart route
            break;
          default:
            api.finalNext(req, res);
            break;
        }
      }
      else if (req.method === 'POST') {
        switch (req.url) {
          case "/api/createuser/":
            api.CreateNewUser(req, res);
            break;
          case '/api/login/':
            api.loginHandler(req, res);
            break;
          default:
            api.finalNext(req, res);
            break;
        }
      }
      else {
        api.JsonHandlerWithStatueCode(req, res, 405, { Error: 'Method Not Allowed' });
      }
    });
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on port ${PORT}`);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error('Address in use, retrying...');
    setTimeout(() => {
      server.close();
      server.listen(PORT, "0.0.0.0");
    }, 1000);
  }
});