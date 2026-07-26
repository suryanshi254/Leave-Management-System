using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LeaveManagement.API.Migrations
{
    /// <inheritdoc />
    public partial class AddLeavePolicy : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_LeavePolicies",
                table: "LeavePolicies");

            migrationBuilder.DropColumn(
                name: "AnnualQuota",
                table: "LeavePolicies");

            migrationBuilder.RenameTable(
                name: "LeavePolicies",
                newName: "LeavePolicy");

            migrationBuilder.RenameColumn(
                name: "Quarter4Quota",
                table: "LeavePolicy",
                newName: "Quarter4Leaves");

            migrationBuilder.RenameColumn(
                name: "Quarter3Quota",
                table: "LeavePolicy",
                newName: "Quarter3Leaves");

            migrationBuilder.RenameColumn(
                name: "Quarter2Quota",
                table: "LeavePolicy",
                newName: "Quarter2Leaves");

            migrationBuilder.RenameColumn(
                name: "Quarter1Quota",
                table: "LeavePolicy",
                newName: "Quarter1Leaves");

            migrationBuilder.RenameColumn(
                name: "MinimumLeaveDays",
                table: "LeavePolicy",
                newName: "AnnualLeaves");

            migrationBuilder.RenameColumn(
                name: "CarryForwardAllowed",
                table: "LeavePolicy",
                newName: "IsActive");

            migrationBuilder.RenameColumn(
                name: "AllowAdvanceLeave",
                table: "LeavePolicy",
                newName: "HalfDayAllowed");

            migrationBuilder.AddPrimaryKey(
                name: "PK_LeavePolicy",
                table: "LeavePolicy",
                column: "PolicyId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_LeavePolicy",
                table: "LeavePolicy");

            migrationBuilder.RenameTable(
                name: "LeavePolicy",
                newName: "LeavePolicies");

            migrationBuilder.RenameColumn(
                name: "Quarter4Leaves",
                table: "LeavePolicies",
                newName: "Quarter4Quota");

            migrationBuilder.RenameColumn(
                name: "Quarter3Leaves",
                table: "LeavePolicies",
                newName: "Quarter3Quota");

            migrationBuilder.RenameColumn(
                name: "Quarter2Leaves",
                table: "LeavePolicies",
                newName: "Quarter2Quota");

            migrationBuilder.RenameColumn(
                name: "Quarter1Leaves",
                table: "LeavePolicies",
                newName: "Quarter1Quota");

            migrationBuilder.RenameColumn(
                name: "IsActive",
                table: "LeavePolicies",
                newName: "CarryForwardAllowed");

            migrationBuilder.RenameColumn(
                name: "HalfDayAllowed",
                table: "LeavePolicies",
                newName: "AllowAdvanceLeave");

            migrationBuilder.RenameColumn(
                name: "AnnualLeaves",
                table: "LeavePolicies",
                newName: "MinimumLeaveDays");

            migrationBuilder.AddColumn<int>(
                name: "AnnualQuota",
                table: "LeavePolicies",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddPrimaryKey(
                name: "PK_LeavePolicies",
                table: "LeavePolicies",
                column: "PolicyId");
        }
    }
}
