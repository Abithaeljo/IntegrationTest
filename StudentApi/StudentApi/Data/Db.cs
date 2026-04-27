using Npgsql;

namespace StudentApi.Data
{
    public class Db
    {
        private readonly string _conn;

        public Db(IConfiguration config)
        {
            _conn = config.GetConnectionString("DefaultConnection");
        }

        public NpgsqlConnection GetConnection()
            => new NpgsqlConnection(_conn);
    }
}
