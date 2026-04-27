using System.ComponentModel.DataAnnotations.Schema;

namespace StudentApi.Models
{
    [Table("student_data")]
    public class Student
    {
        [Column("id")]
        public Guid Id { get; set; }
        [Column("name")]
        public string Name { get; set; }
        [Column("mobile")]
        public string Mobile { get; set; }
        [Column("dob")]
        public DateTime Dob { get; set; }
        [Column("country")]
        public string Country { get; set; }
        [Column("gender")]
        public string Gender { get; set; }
        [Column("is_indian")]
        public bool Is_indian { get; set; } = false;
    }
}
