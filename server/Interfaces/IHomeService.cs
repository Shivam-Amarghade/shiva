using Server.DTOs.Home;
namespace Server.Interfaces
{
    public interface IHomeService
    {
        Task<ServerInfoDto> GetServerInfoAsync();
    }
}
