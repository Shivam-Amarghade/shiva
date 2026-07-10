using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Server.Interfaces;
namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HomeController : ControllerBase
    {
        private readonly IHomeService _homeService;
        public HomeController(IHomeService homeService)
        {
            _homeService = homeService;
        }
        [HttpGet("server-info")]
        public async Task<IActionResult> GetServerInfo()
        {
            var result = await _homeService.GetServerInfoAsync();
            return Ok(result);
        }
    }
}
