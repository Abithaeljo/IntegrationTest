using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentApi.Models;
using Npgsql;

namespace StudentApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentController : ControllerBase
    {
        private readonly AppDbContext _context;
        public StudentController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public IActionResult GetAllStudents()
        {
            using var conn = _context.Database.GetDbConnection();
            conn.Open();
            using var cmd = conn.CreateCommand();
            cmd.CommandText = "SELECT * FROM student_data";
            var students = new List<Student>();
            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                var student = new Student
                {
                    Id = reader.GetGuid(0),
                    Name = reader.GetString(1),
                    Mobile = reader.GetString(2),
                    Dob = reader.GetDateTime(3),
                    Country = reader.GetString(4),
                    Gender = reader.GetString(5),
                    Is_indian = reader.GetBoolean(6)

                }
            ;
                students.Add(student);

            }
            return Ok(students);
        }
        [HttpPost]

        public IActionResult AddStudent(Student student)
        {
            student.Id = Guid.NewGuid();
            _context.Students.Add(student);
            _context.SaveChanges();
            return Ok(student);
        }
        [HttpPatch("{id}")]
        public IActionResult UpdateStudent(Guid id, Student student)
        {
            var existingStudent = _context.Students.Find(id);
            if (existingStudent == null)
            {
                return NotFound();
            }
            existingStudent.Name = student.Name;
            existingStudent.Mobile = student.Mobile;
            existingStudent.Dob = student.Dob;
            existingStudent.Country = student.Country;
            existingStudent.Gender = student.Gender;
            existingStudent.Is_indian = student.Is_indian;
            _context.SaveChanges();
            return Ok(existingStudent);
        }
        [HttpDelete("{id}")]
        public IActionResult DeleteStudent(Guid id)
        {
            var connection = _context.Database.GetDbConnection();
            connection.Open();
            using var cmd = connection.CreateCommand();
            cmd.CommandText = "DELETE FROM student_data WHERE id = @id";
            var param = cmd.CreateParameter();
            param.ParameterName = "@id";
            param.Value = id;
            cmd.Parameters.Add(param);
            var rowsAffected = cmd.ExecuteNonQuery();
            if (rowsAffected == 0)
            {
                return NotFound();
            }
            return NoContent();

        }
    }
}
