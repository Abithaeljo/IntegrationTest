using System.ComponentModel.DataAnnotations.Schema;

namespace StudentApi.Models
{
    [Table("country")]

    public class Country
    {
        [Column("id")]
        public Guid Id { get; set; }
        [Column("name")]
        public string Name { get; set; }
        [Column("sort_order")]
        public int Sort_Order { get; set; }
    }
}
