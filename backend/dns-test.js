import dns from 'dns';
import { promisify } from 'util';

dns.setServers(['8.8.8.8']);
const resolveSrv = promisify(dns.resolveSrv);

(async () => {
  try {
    const srv = await resolveSrv('_mongodb._tcp.mymedia.lhwchyu.mongodb.net');
    console.log('SRV Records found:');
    srv.forEach((record, index) => {
      console.log(`${index + 1}. ${record.name}:${record.port} (Priority: ${record.priority}, Weight: ${record.weight})`);
    });
  } catch (err) {
    console.error('DNS SRV Resolution Error:', err);
  }
})();
