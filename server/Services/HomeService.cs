using Server.DTOs.Home;
using Server.Interfaces;
namespace Server.Services
{
    public class HomeService:IHomeService
    {
        public async Task<ServerInfoDto> GetServerInfoAsync()
        {
            string machineName = Environment.MachineName.ToLower();
            string serverName = machineName switch
            {
                "liveweb1" => "BHASKARACHARYA",//37
                "liveweb2" => "CHANAKYA",//38
                "liveweb3" => "CVRAMAN",//39
                "liveweb4" => "NAGARJUN",//40
                "liveweb5" => "BETWA",//41
                "liveweb6" => "JHELUM",//42
                "dscsign" => "NARMADA",//95
                "mpoweb7" => "SATPURA",//152
                "pws01" => "YAMUNA",//70
                "pws02" => "KAVERI",//71
                "pws03" => "TAPTI",//72
                "liveweb12" => "GANGA",//34
                "liveweb14" => "HIMALAYA",//93
                _ => "MPOnline"
            };
            return await Task.FromResult(new ServerInfoDto
            {
                ServerName = serverName
            });
        }
    }
}
